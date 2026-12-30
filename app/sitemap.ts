import type { MetadataRoute } from "next"
import { allProjects } from "@/lib/projects"\nimport { posts } from "@/lib/blog"
import { projectSlug } from "@/lib/project-slug"
import { SITE } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    { url: `${SITE.url}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/projects`, lastModified, changeFrequency: "monthly", priority: 0.8 },\n    { url: `${SITE.url}/blog`, lastModified, changeFrequency: "weekly", priority: 0.8 },\n    ...posts.map((post) => ({\n      url: `${SITE.url}/blog/${post.slug}`,\n      lastModified: new Date(`${post.date}T00:00:00Z`),\n      changeFrequency: "monthly" as const,\n      priority: 0.6,\n    })),
    ...allProjects().map((p) => ({
      url: `${SITE.url}/projects/${projectSlug(p.title)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
