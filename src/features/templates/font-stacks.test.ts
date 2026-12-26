import assert from "node:assert/strict";
import test from "node:test";

import { buildTemplateCssVariables } from "./design-tokens";
import { resolveFontStack } from "./font-stacks";
import { TEMPLATE_REGISTRY } from "./registry";

const FONT_VARIABLES = [
    "--template-font-heading",
    "--template-font-body",
    "--public-font-display",
    "--public-font-body",
];

test("a stored font keeps its real name and gains its dev server name", () => {
    assert.equal(resolveFontStack("Instrument Sans"), "Instrument Sans, instrumentSans, Inter, sans-serif");
    assert.equal(resolveFontStack("'Geist Mono'"), "'Geist Mono', geistMono, Inter, sans-serif");
    assert.equal(resolveFontStack("Noto Sans Arabic"), "Noto Sans Arabic, notoSansArabic, Inter, sans-serif");
});

test("the default font is not listed twice", () => {
    assert.equal(resolveFontStack("Inter"), "Inter, sans-serif");
    assert.equal(resolveFontStack('"Inter"'), '"Inter", sans-serif');
});

test("a font that is not stored falls back to the default font instead of the browser's Times", () => {
    assert.equal(resolveFontStack("Instrument Serif"), "Instrument Serif, Inter, sans-serif");
});

test("a font stack from a client config keeps its own fallbacks", () => {
    assert.equal(resolveFontStack("Instrument Sans, sans-serif"), "Instrument Sans, instrumentSans, sans-serif");
    assert.equal(resolveFontStack("Display Sans, Georgia, serif"), "Display Sans, Georgia, serif");
    assert.equal(resolveFontStack("var(--brand-font, Inter)"), "var(--brand-font, Inter)");
});

test("every font variable of every template ends in a generic font", () => {
    const templates = Object.values(TEMPLATE_REGISTRY);

    assert.ok(templates.length > 0);
    for (const config of templates) {
        const variables = buildTemplateCssVariables(config);
        for (const name of FONT_VARIABLES) {
            assert.match(variables[name], /, sans-serif$/, `${config.id} ${name}`);
        }
    }
});
