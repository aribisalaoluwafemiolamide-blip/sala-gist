import { MetadataRoute } from "next";
import { CATEGORIES, SITE_URL } from "@/lib/constants";
import { getStore } from "@/lib/store";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 1
    },
    {
      url: `${SITE_URL}/search`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.7
    }
  ];

  const categoryRoutes = CATEGORIES.map((category) => ({
    url: `${SITE_URL}/category/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: 0.8
  }));

  try {
    const store = await getStore();
    const posts = store.posts.filter((post) => post.published);

    const postRoutes = posts.map((post) => ({
      url: `${SITE_URL}/post/${post.slug}`,
      lastModified: post.updatedAt || new Date(),
      changeFrequency: "daily" as const,
      priority: 0.9
    }));

    return [...staticRoutes, ...categoryRoutes, ...postRoutes];
  } catch {
    return [...staticRoutes, ...categoryRoutes];
  }
}
