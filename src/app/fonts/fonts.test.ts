import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const fontsDir = dirname(fileURLToPath(import.meta.url));
const srcDir = join(fontsDir, "..", "..");
const FAMILIES = ["inter", "instrument-sans", "geist-mono", "noto-sans-arabic"];
const WOFF2_SIGNATURE = "wOF2";

const readFontSource = (name: string) => {
  const path = join(fontsDir, name);
  return existsSync(path) ? readFileSync(path, "utf8") : "";
};

const listFontFiles = () => {
  const path = join(fontsDir, "files");
  return existsSync(path) ? readdirSync(path).sort() : [];
};

test("no source file downloads fonts from Google during the build", () => {
  const offenders = readdirSync(srcDir, { recursive: true, encoding: "utf8" })
    .filter((path) => /\.(ts|tsx|css)$/.test(path) && !/\.test\.tsx?$/.test(path))
    .filter((path) =>
      /next\/font\/google|fonts\.(googleapis|gstatic)\.com/.test(readFileSync(join(srcDir, path), "utf8")),
    );

  assert.deepEqual(offenders, [], `use ${relative(srcDir, fontsDir)} instead`);
});

test("every stored font file is used, and every used file is stored", () => {
  const source = readFontSource("index.ts") + readFontSource("extended-subsets.css");
  const used = [...source.matchAll(/\.\/files\/([\w-]+\.woff2)/g)].map((match) => match[1]).sort();

  assert.ok(used.length > 0);
  assert.deepEqual(used, listFontFiles());
});

test("stored font files are WOFF2 files, not error pages or LFS pointers", () => {
  const files = listFontFiles();

  assert.ok(files.length > 0);
  for (const file of files) {
    const signature = readFileSync(join(fontsDir, "files", file)).subarray(0, 4).toString("latin1");
    assert.equal(signature, WOFF2_SIGNATURE, file);
  }
});

test("each font ships with its own licence text", () => {
  for (const family of FAMILIES) {
    const licence = readFontSource(join("licenses", `${family}-OFL.txt`));
    assert.match(licence, /^Copyright \d{4} The .+ Project Authors/, family);
    assert.match(licence, /SIL OPEN FONT LICENSE Version 1\.1/, family);
  }
});
