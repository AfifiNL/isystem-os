import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const fontsDir = dirname(fileURLToPath(import.meta.url));
const srcDir = join(fontsDir, "..", "..");
const FAMILY_NAMES: Record<string, string> = {
  inter: "Inter",
  "instrument-sans": "Instrument Sans",
  "geist-mono": "Geist Mono",
  "noto-sans-arabic": "Noto Sans Arabic",
};
const FAMILIES = Object.keys(FAMILY_NAMES);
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

test("every font keeps its real name, because templates and client configs ask for it", () => {
  const loader = readFontSource("index.ts");
  const faces = readFontSource("extended-subsets.css").match(/@font-face \{[^}]*\}/g) ?? [];

  for (const [slug, name] of Object.entries(FAMILY_NAMES)) {
    assert.ok(loader.includes(`{ prop: "font-family", value: "${name}" }`), `${name} in index.ts`);
    const ownFaces = faces.filter((face) => face.includes(`./files/${slug}-`));
    assert.ok(ownFaces.length > 0, name);
    for (const face of ownFaces) {
      assert.ok(face.includes(`font-family: "${name}";`), `${name} in ${face}`);
    }
  }
});

test("the layout loads the extra character sets before the main files, which must win", () => {
  const layout = readFileSync(join(fontsDir, "..", "layout.tsx"), "utf8");
  const extraSets = layout.indexOf('import "./fonts/extended-subsets.css"');
  const mainFiles = layout.indexOf('from "./fonts"');

  assert.ok(extraSets >= 0 && mainFiles > extraSets);
});

test("the font variables sit on <html>, where the theme resolves --font-sans", () => {
  const layout = readFileSync(join(fontsDir, "..", "layout.tsx"), "utf8");

  assert.match(layout, /<html[^>]*className=\{fontVariables\}/);
});
