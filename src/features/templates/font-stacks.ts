/**
 * Templates and client configs ask for fonts by their real name. In a build that
 * name is enough. The dev server (Turbopack) gives the main file of each font in
 * src/app/fonts/index.ts the name of its constant instead, so that name follows.
 */
const DEV_SERVER_NAMES: Readonly<Record<string, string>> = {
    "instrument sans": "instrumentSans",
    "geist mono": "geistMono",
    "noto sans arabic": "notoSansArabic",
};

const normalizeFontName = (name: string) => name.trim().replace(/^["']|["']$/g, "").toLowerCase();

/** Used after a font that is not stored in src/app/fonts, or has not loaded. */
const DEFAULT_FONT = "Inter";

/**
 * Completes a single font name such as `Instrument Sans` with fallbacks. A
 * stack that already has its own fallbacks keeps them.
 */
export function resolveFontStack(value: string): string {
    const isFontFunction = value.includes("(");
    if (isFontFunction) return value;

    const [first = "", ...ownFallbacks] = value.split(",").map((name) => name.trim());
    const fontName = normalizeFontName(first);
    const devServerName = DEV_SERVER_NAMES[fontName];
    const isDefaultFont = fontName === DEFAULT_FONT.toLowerCase();
    const defaultFallbacks = isDefaultFont ? ["sans-serif"] : [DEFAULT_FONT, "sans-serif"];
    const fallbacks = ownFallbacks.length > 0 ? ownFallbacks : defaultFallbacks;

    return [first, ...(devServerName ? [devServerName] : []), ...fallbacks].join(", ");
}
