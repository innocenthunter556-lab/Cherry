import type { MetadataRoute } from "next";
import { publicEnv } from "@/lib/env";

const ROUTES = [
  "",
  "/about",
  "/services",
  "/wedding-catering",
  "/corporate-catering",
  "/birthday-catering",
  "/traditional-functions",
  "/outdoor-catering",
  "/menu",
  "/packages",
  "/gallery",
  "/specialities",
  "/custom-menu",
  "/book",
  "/reviews",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = publicEnv.siteUrl.replace(/\/$/, "");
  return ROUTES.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/book" ? 0.9 : 0.7,
  }));
}
