import type { Metadata, Viewport } from "next";
import { LanguageProvider } from "@/lib/language-context";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

/**
 * SEO: migrated from the source's static <title> / <meta name="description">
 * / <meta name="theme-color"> via the Next.js Metadata API. These are the
 * English defaults (matching the source's initial, pre-JS document head);
 * `LanguageProvider` updates `document.title` and the description meta tag
 * client-side on language switch, exactly like the source's `setLanguage()`.
 */
export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: SITE_CONFIG.themeColor,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
