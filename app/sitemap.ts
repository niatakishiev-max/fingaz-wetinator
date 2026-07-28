import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://fingaz-wetinator.ru/", lastModified: new Date("2026-07-28"), changeFrequency: "weekly", priority: 1 },
    { url: "https://fingaz-wetinator.ru/en/", lastModified: new Date("2026-07-28"), changeFrequency: "weekly", priority: 0.8 },
  ];
}