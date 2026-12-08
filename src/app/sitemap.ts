import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/services", "/shop", "/booking", "/about", "/contact", ...services.map((s) => `/services/${s.slug}`)];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
