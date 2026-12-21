// The live domain. Metadata, robots.txt and the sitemap all use it, so it is
// fixed here rather than read from .env (which was copied from BFLS).
export const SITE_URL = "https://www.plcs.co.in";

export const siteConfig = {
  name: "Pharma Legal & Compliance Summit",
  description:
    "Pharma Legal & Compliance Summit (PLCS) brings together pharmaceutical industry leaders, legal experts and compliance professionals.",
  url: SITE_URL,
  locale: "en-IN",
  currency: "INR",
} as const;
