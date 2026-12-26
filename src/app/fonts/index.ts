import localFont from "next/font/local";

// The fonts are stored in this repository, so a build never contacts Google.
// Each call holds the character set that is preloaded; extended-subsets.css adds
// the rest under the same family name. Keep the real names: templates and client
// configs ask for "Instrument Sans" or "Inter" directly. The dev server
// (Turbopack) ignores `declarations`, so each fallback list repeats the name.
// next/font accepts only literal arguments, so nothing here can be shared.

const inter = localFont({
  src: "./files/inter-latin.woff2",
  variable: "--font-inter",
  weight: "400 800",
  style: "normal",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Inter", "Inter Fallback"],
  declarations: [
    { prop: "font-family", value: "Inter" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const instrumentSans = localFont({
  src: "./files/instrument-sans-latin.woff2",
  variable: "--font-instrument-sans",
  weight: "500 700",
  style: "normal",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Instrument Sans", "Instrument Sans Fallback"],
  declarations: [
    { prop: "font-family", value: "Instrument Sans" },
    { prop: "font-stretch", value: "100%" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const geistMono = localFont({
  src: "./files/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  style: "normal",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Geist Mono", "Geist Mono Fallback"],
  declarations: [
    { prop: "font-family", value: "Geist Mono" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const notoSansArabic = localFont({
  src: "./files/noto-sans-arabic-arabic.woff2",
  variable: "--font-arabic",
  weight: "400 700",
  style: "normal",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Noto Sans Arabic", "Noto Sans Arabic Fallback"],
  declarations: [
    { prop: "font-family", value: "Noto Sans Arabic" },
    { prop: "font-stretch", value: "100%" },
    {
      prop: "unicode-range",
      value:
        "U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC, U+102E0-102FB, U+10E60-10E7E, U+10EC2-10EC7, U+10EC9-10EEE, U+10EF0-10EFF, U+1EE00-1EE03, U+1EE05-1EE1F, U+1EE21-1EE22, U+1EE24, U+1EE27, U+1EE29-1EE32, U+1EE34-1EE37, U+1EE39, U+1EE3B, U+1EE42, U+1EE47, U+1EE49, U+1EE4B, U+1EE4D-1EE4F, U+1EE51-1EE52, U+1EE54, U+1EE57, U+1EE59, U+1EE5B, U+1EE5D, U+1EE5F, U+1EE61-1EE62, U+1EE64, U+1EE67-1EE6A, U+1EE6C-1EE72, U+1EE74-1EE77, U+1EE79-1EE7C, U+1EE7E, U+1EE80-1EE89, U+1EE8B-1EE9B, U+1EEA1-1EEA3, U+1EEA5-1EEA9, U+1EEAB-1EEBB, U+1EEF0-1EEF1",
    },
  ],
});

export const fontVariables = [inter, instrumentSans, geistMono, notoSansArabic]
  .map((font) => font.variable)
  .join(" ");
