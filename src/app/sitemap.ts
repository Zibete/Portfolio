import type { MetadataRoute } from "next";
import { hasProjectMdxModule } from "@/content/projects/registry";
import { getPublishedProjectEntries } from "@/lib/mdx";
import { getAbsoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const projectEntries = (await getPublishedProjectEntries()).filter((entry) =>
    hasProjectMdxModule(entry.slug),
  );

  const homeEntry: MetadataRoute.Sitemap[number] = {
    url: getAbsoluteUrl("/").toString(),
    lastModified,
    changeFrequency: "weekly",
    priority: 1,
  };
  const projectEntriesWithMetadata: MetadataRoute.Sitemap = projectEntries.map(
    (entry) => ({
      url: getAbsoluteUrl(`/projects/${entry.slug}`).toString(),
      lastModified,
      changeFrequency: "monthly",
      priority: entry.frontmatter.featured ? 0.9 : 0.8,
    }),
  );

  return [
    homeEntry,
    ...projectEntriesWithMetadata,
  ];
}
