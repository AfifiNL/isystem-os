import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import "./fonts/extended-subsets.css";
import { fontVariables } from "./fonts";
import "./globals.css";
import { getActiveTemplate } from "@/features/templates/actions";
import { pickSiteDescription } from "@/features/templates/site-description";
import { AuthListener } from "@/features/auth/ui/auth-listener";
import { ThreeWarningsSilencer } from "@/shared/ui/three-warnings-silencer";
import { LOCALE_COOKIE_KEY } from "@/shared/lib/i18n/cookies";
import {
  DEFAULT_LOCALE,
  LOCALE_HEADER_KEY,
  PATHNAME_HEADER_KEY,
  getLocaleDirection,
  isNonLocalizedPath,
  isSupportedLocale,
} from "@/shared/lib/i18n/routing";

export async function generateMetadata(): Promise<Metadata> {
  const { settings, config, locale } = await getActiveTemplate();
  const siteName = settings.siteName || config.name;
  const customFavicon = settings.siteChrome?.brand.faviconUrl?.trim();
  const localizedDescription = pickSiteDescription(settings, locale) || config.description;

  return {
    title: {
      default: siteName,
      template: `%s | ${siteName}`,
    },
    description: localizedDescription,
    applicationName: siteName,
    // Default icons are served from src/app/{favicon.ico,icon.png,apple-icon.png}
    // via Next.js file-based conventions. Only override when a workspace has
    // uploaded a custom favicon in the dashboard.
    ...(customFavicon
      ? {
          icons: {
            icon: [{ url: customFavicon }],
            shortcut: [{ url: customFavicon }],
            apple: [{ url: customFavicon }],
          },
        }
      : {}),
  };
}

export const viewport = {
  themeColor: "#002f58",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerStore = await headers();
  const cookieStore = await cookies();
  const headerLocale = headerStore.get(LOCALE_HEADER_KEY);
  const cookieLocale = cookieStore.get(LOCALE_COOKIE_KEY)?.value;
  const pathname = headerStore.get(PATHNAME_HEADER_KEY) ?? "/";

  // Force English LTR for non-localized surfaces (admin dashboard, login,
  // setup) regardless of the visitor's locale cookie. The dashboard UI is
  // English-only by product decision; bleeding RTL into it would break the
  // admin shell.
  const isAdminSurface = isNonLocalizedPath(pathname);
  const resolvedLocale = isAdminSurface
    ? DEFAULT_LOCALE
    : isSupportedLocale(headerLocale)
      ? headerLocale
      : isSupportedLocale(cookieLocale)
        ? cookieLocale
        : DEFAULT_LOCALE;
  const direction = getLocaleDirection(resolvedLocale);

  // The font variables belong on <html>: the theme resolves --font-sans there,
  // so on <body> they come too late and text without a font class, including
  // the whole dashboard, falls back to the browser's Times.
  return (
    <html lang={resolvedLocale} dir={direction} className={fontVariables} suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <ThreeWarningsSilencer />
        <AuthListener />
        {children}
      </body>
    </html>
  );
}
