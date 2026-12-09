import { createCipheriv, createDecipheriv, randomBytes, createHash } from "node:crypto";

const SECRET = "raschet-app::oc-sk::v1";

function keyBytes(): Buffer {
  return createHash("sha256").update(SECRET).digest();
}

/** Шифрует секрет для хранения на диске: «enc:» + base64(iv + ciphertext) */
export function encryptSecret(plain: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", keyBytes(), iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `enc:${Buffer.concat([iv, tag, enc]).toString("base64")}`;
}

/** Расшифровывает «enc:…»; обычный текст пропускает как есть */
export function decryptSecret(stored: string): string {
  if (!stored.startsWith("enc:")) return stored;
  const buf = Buffer.from(stored.slice(4), "base64");
  const iv = buf.subarray(0, 12);
  const tag = buf.subarray(12, 28);
  const enc = buf.subarray(28);
  const decipher = createDecipheriv("aes-256-gcm", keyBytes(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(enc), decipher.final()]).toString("utf8");
}
