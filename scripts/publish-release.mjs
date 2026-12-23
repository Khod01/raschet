/**
 * Публикация релиза на GitHub без electron-builder:
 * создаёт один релиз v<версия> и загружает в него установщик, blockmap, latest.yml и портативный exe.
 *
 * Запуск: GH_TOKEN=... node scripts/publish-release.mjs
 * Токену нужны права Contents: Read and write на репозитории Khod01/raschet.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OWNER = "Khod01";
const REPO = "raschet";
const token = process.env.GH_TOKEN || "";
if (!token) {
  console.error("Нет GH_TOKEN в переменных окружения");
  process.exit(1);
}

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
const version = pkg.version;
const tag = `v${version}`;
const releaseDir = path.join(ROOT, "release");

const api = (url, init = {}) =>
  fetch(`https://api.github.com${url}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "raschet-app",
      ...(init.headers ?? {}),
    },
  });

// 0. Проверка файлов ДО создания релиза, чтобы при ошибке не оставался пустой релиз
const setupName = `Raschet-Setup-${version}.exe`;
const required = [setupName, "latest.yml"];
const missing = required.filter((n) => !fs.existsSync(path.join(releaseDir, n)));
if (missing.length) {
  console.error(`В папке release нет обязательных файлов: ${missing.join(", ")}`);
  process.exit(1);
}
const yml = fs.readFileSync(path.join(releaseDir, "latest.yml"), "utf8");
if (!yml.includes(`version: ${version}`) || !yml.includes(setupName)) {
  console.error("latest.yml не соответствует версии " + version);
  process.exit(1);
}
// портативный exe: СНАЧАЛА версионированный «Расчёт-<версия>.exe» (он есть, когда старый
// «Расчёт.exe» занят запущенной портативной программой и не может быть перезаписан),
// и только потом обычный «Расчёт.exe»
const portableName = [`Расчёт-${version}.exe`, "Расчёт.exe"].find((n) =>
  fs.existsSync(path.join(releaseDir, n)),
);
if (!portableName) {
  console.error("В папке release нет портативного exe (Расчёт.exe)");
  process.exit(1);
}
// все файлы должны быть от одной сборки: установщик, портативный exe и latest.yml пишутся
// в конце сборки, поэтому не могут быть заметно старше установщика
const setupMtime = fs.statSync(path.join(releaseDir, setupName)).mtimeMs;
for (const n of [portableName, "latest.yml"]) {
  if (fs.statSync(path.join(releaseDir, n)).mtimeMs < setupMtime - 5000) {
    console.error(`${n} старше установщика ${setupName} — похоже, остался от прошлой сборки`);
    process.exit(1);
  }
}
const candidates = [
  [setupName, setupName],
  [`Raschet-Setup-${version}.exe.blockmap`, `Raschet-Setup-${version}.exe.blockmap`],
  ["latest.yml", "latest.yml"],
];
const files = candidates
  .map(([local, asset]) => ({ file: path.join(releaseDir, local), asset }))
  .filter((f) => fs.existsSync(f.file));
files.push({ file: path.join(releaseDir, portableName), asset: `Raschet-Portable-${version}.exe` });

// 1. Релиз: найти или создать
let rel = await api(`/repos/${OWNER}/${REPO}/releases/tags/${tag}`);
let release;
if (rel.ok) {
  release = await rel.json();
  console.log(`Релиз ${tag} уже существует (id ${release.id}), догружаем файлы`);
} else {
  const created = await api(`/repos/${OWNER}/${REPO}/releases`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      tag_name: tag,
      name: `Расчёт ${version}`,
      body: `Установщик и портативная версия «Расчёт» ${version}.\n\nУстановленная программа сама предложит обновление (кнопка «Доступно обновление» в левой панели).`,
      draft: false,
      prerelease: false,
    }),
  });
  if (!created.ok) {
    console.error("Не удалось создать релиз:", created.status, await created.text());
    process.exit(1);
  }
  release = await created.json();
  console.log(`Создан релиз ${tag} (id ${release.id})`);
}

// 2. Файлы для загрузки уже проверены и собраны в шаге 0

// 3. Загрузка (одноимённые ассеты заменяются)
for (const { file, asset: name } of files) {
  const existing = (release.assets ?? []).find((a) => a.name === name);
  if (existing) {
    await api(`/repos/${OWNER}/${REPO}/releases/assets/${existing.id}`, { method: "DELETE" });
    console.log(`  удалён старый ассет ${name}`);
  }
  const data = fs.readFileSync(file);
  const up = await fetch(
    `https://uploads.github.com/repos/${OWNER}/${REPO}/releases/${release.id}/assets?name=${encodeURIComponent(name)}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/octet-stream",
        "User-Agent": "raschet-app",
      },
      body: data,
    },
  );
  if (!up.ok) {
    console.error(`  ОШИБКА загрузки ${name}:`, up.status, (await up.text()).slice(0, 200));
    process.exit(1);
  }
  console.log(`  загружен ${name} (${(data.length / 1024 / 1024).toFixed(1)} МБ)`);
}

console.log(`Готово: https://github.com/${OWNER}/${REPO}/releases/tag/${tag}`);
