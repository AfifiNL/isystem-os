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

/** Completes a font name or stack such as `Instrument Sans, sans-serif`. */
export function resolveFontStack(value: string): string {
    const [first = "", ...fallbacks] = value.split(",");
    const devServerName = DEV_SERVER_NAMES[normalizeFontName(first)];
    if (!devServerName) return value;

    return [first, devServerName, ...fallbacks].map((name) => name.trim()).join(", ");
}
