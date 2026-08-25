import type { SocialLink } from "@/types";

/**
 * Application-level constants. Content values (title/description) mirror
 * the EN translation defaults and the source `<title>` / `<meta>` tags —
 * used as the static Next.js Metadata fallback before client-side language
 * switching, exactly like the source HTML's initial (pre-JS) document head.
 */
export const SITE_CONFIG = {
  name: "Denzuqo",
  title: "Denzuqo — Software Engineer",
  description:
    "Denzuqo — Software engineer, open-source enthusiast, and Web3 participant with a long-term journey across software development, infrastructure, and blockchain ecosystems.",
  themeColor: "#0000db",
} as const;

/** External profile links, preserved exactly (URLs are immutable content). */
export const SOCIAL_LINKS: {
  github: SocialLink;
  twitter: SocialLink;
  email: SocialLink;
} = {
  github: { label: "GitHub", href: "https://github.com/denzuqo", external: true },
  twitter: { label: "X / Twitter", href: "https://x.com/denzuqo", external: true },
  email: {
    label: "Email",
    href: "mailto:contact@denzuqo.com",
    external: false,
  },
};

export const CONTACT_EMAIL = "contact@denzuqo.com";

export const LANGUAGE_STORAGE_KEY = "site-language";
