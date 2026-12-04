import type { MetadataRoute } from "next";
import { absolute, logicalPaths } from "@/lib/portfolio";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return logicalPaths.map(path => ({ url: absolute(path) }));
}
