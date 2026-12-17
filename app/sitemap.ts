import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { detailApps } from "@/lib/data/apps";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes: Array<[string, number]> = [
    ["/", 1],
    ["/services", 0.9],
    ["/about", 0.8],
    ["/portfolio", 0.8],
    ["/contact", 0.9],
    ["/privacy-policy", 0.3],
    ["/terms-of-service", 0.3],
    ["/app-uploader", 0.8],
    ["/app-uploader/privacy", 0.4],
    ["/app-uploader/terms", 0.4],
    ["/app-uploader/data-deletion", 0.4],
    ["/apps", 0.8],
    ...detailApps.map((a): [string, number] => [`/apps/${a.slug}`, 0.7]),
  ];
  return routes.map(([path, priority]) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
