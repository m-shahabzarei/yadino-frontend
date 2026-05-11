import type {MetadataRoute} from "next";

import {getSiteUrl} from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  if (!siteUrl) {
    return [];
  }

  const routes = ["", "/login", "/register", "/tools", "/account", "/subscription"];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
    lastModified: new Date(),
  }));
}
