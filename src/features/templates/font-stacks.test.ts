import assert from "node:assert/strict";
import test from "node:test";

import { buildTemplateCssVariables } from "./design-tokens";
import { resolveFontStack } from "./font-stacks";
import { isystemAgencyConfig } from "./configs/isystem-agency";

test("a stored font keeps its real name and gains its dev server name", () => {
    assert.equal(resolveFontStack("Instrument Sans"), "Instrument Sans, instrumentSans");
    assert.equal(resolveFontStack("'Geist Mono'"), "'Geist Mono', geistMono");
    assert.equal(resolveFontStack("Noto Sans Arabic"), "Noto Sans Arabic, notoSansArabic");
});

test("a font stack from a client config keeps its own fallbacks", () => {
    assert.equal(resolveFontStack("Instrument Sans, sans-serif"), "Instrument Sans, instrumentSans, sans-serif");
});

test("other names, and names that already match, are left alone", () => {
    assert.equal(resolveFontStack("Inter"), "Inter");
    assert.equal(resolveFontStack("Display Sans"), "Display Sans");
    assert.equal(resolveFontStack("var(--brand-font, Inter)"), "var(--brand-font, Inter)");
});

test("templates pass their font names through the resolver", () => {
    const variables = buildTemplateCssVariables(isystemAgencyConfig);

    assert.equal(variables["--template-font-heading"], "Instrument Sans, instrumentSans");
    assert.equal(variables["--template-font-body"], "Inter");
});
