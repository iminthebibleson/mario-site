import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { tools } from "@/lib/tools";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/mod", "/tools", "/downloads", "/resources", "/community", "/wiki", ...tools.map((t) => `/tools/${t.slug}`)];
  return routes.map((r) => ({ url: `${site.url}${r}`, lastModified: site.updated }));
}
