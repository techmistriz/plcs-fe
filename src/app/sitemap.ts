import type { MetadataRoute } from "next";

import { SITE_URL } from "@/src/config/site.config";

const ROUTES = [
  "",
  "/about-witness",
  "/contact",
  "/gallery",
  "/past-editions",
  "/summit-secretariat",
  "/privacy-policy",
  "/refund-policy",
  "/terms-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.6,
  }));
}
