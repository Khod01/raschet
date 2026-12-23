import { describe, it, expect } from "vitest";
import { isNewerVersion } from "../src/core/update";

describe("isNewerVersion", () => {
  it("обычные случаи", () => {
    expect(isNewerVersion("1.0.1", "1.0.0")).toBe(true);
    expect(isNewerVersion("1.1.0", "1.0.9")).toBe(true);
    expect(isNewerVersion("2.0.0", "1.9.9")).toBe(true);
    expect(isNewerVersion("1.0.0", "1.0.0")).toBe(false);
    expect(isNewerVersion("1.0.0", "1.0.1")).toBe(false);
  });
  it("многозначные числа и префикс v", () => {
    expect(isNewerVersion("v1.10.0", "1.9.0")).toBe(true);
    expect(isNewerVersion("1.0.0", "1.0")).toBe(false);
    expect(isNewerVersion("1.0.10", "1.0.2")).toBe(true);
  });
  it("суффиксы и мусор не ломают сравнение", () => {
    expect(isNewerVersion("1.2.0-beta.1", "1.1.0")).toBe(true);
    expect(isNewerVersion("", "1.0.0")).toBe(false);
    expect(isNewerVersion("abc", "1.0.0")).toBe(false);
  });
});
