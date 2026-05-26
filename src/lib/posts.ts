import { CATEGORIES } from "@/lib/constants";
import { StorePost, getStore, sortPostsDescending, updateStore } from "@/lib/store";

export interface PostFilters {
  page?: number;
  limit?: number;
  category?: string;
  q?: string;
  featured?: boolean;
  trending?: boolean;
}

export function isValidCategory(slug: string) {
  return CATEGORIES.some((item) => item.slug === slug);
}

function matchesSearch(post: StorePost, query: string) {
  const search = query.trim().toLowerCase();
  if (!search) {
    return true;
  }

  const haystack = [
    post.title,
    post.excerpt,
    post.content,
    post.category,
    ...(post.tags || [])
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(search);
}

function applyFilters(posts: StorePost[], filters: PostFilters) {
  return posts.filter((post) => {
    if (!post.published) {
      return false;
    }

    if (filters.category && post.category !== filters.category) {
      return false;
    }

    if (typeof filters.featured === "boolean" && post.featured !== filters.featured) {
      return false;
    }

    if (typeof filters.trending === "boolean" && post.trending !== filters.trending) {
      return false;
    }

    if (filters.q && !matchesSearch(post, filters.q)) {
      return false;
    }

    return true;
  });
}

export async function getHomePageData() {
  const store = await getStore();
  const publishedPosts = sortPostsDescending(store.posts.filter((post) => post.published));

  const featuredPosts = publishedPosts.filter((post) => post.featured).slice(0, 5);
  const trendingPosts = [...publishedPosts]
    .filter((post) => post.trending)
    .sort((a, b) => b.views - a.views)
    .slice(0, 6);
  const latestPosts = publishedPosts.slice(0, 12);

  return {
    featuredPosts,
    trendingPosts,
    latestPosts
  };
}

export async function getPaginatedPosts(filters: PostFilters) {
  const page = Number(filters.page) > 0 ? Number(filters.page) : 1;
  const limit = Number(filters.limit) > 0 ? Number(filters.limit) : 9;
  const skip = (page - 1) * limit;

  const store = await getStore();
  const filtered = applyFilters(sortPostsDescending(store.posts), filters);
  const paginated = filtered.slice(skip, skip + limit);
  const total = filtered.length;

  return {
    posts: paginated,
    page,
    limit,
    total,
    totalPages: Math.max(1, Math.ceil(total / limit))
  };
}

export async function getPostBySlug(slug: string, incrementViews = false) {
  if (!incrementViews) {
    const store = await getStore();
    return store.posts.find((post) => post.slug === slug && post.published) || null;
  }

  let selected: StorePost | null = null;
  await updateStore((store) => {
    const target = store.posts.find((post) => post.slug === slug && post.published);
    if (!target) {
      return;
    }
    target.views += 1;
    target.updatedAt = new Date().toISOString();
    selected = { ...target };
  });

  return selected;
}

export async function getPostById(id: string) {
  const store = await getStore();
  return store.posts.find((post) => post._id === id) || null;
}

export async function getRelatedPosts(params: {
  category: string;
  excludeSlug: string;
  limit?: number;
}) {
  const limit = params.limit ?? 3;
  const store = await getStore();
  const filtered = sortPostsDescending(
    store.posts.filter(
      (post) =>
        post.published && post.category === params.category && post.slug !== params.excludeSlug
    )
  );

  return filtered.slice(0, limit);
}

export async function getCategoryStats() {
  const store = await getStore();
  return CATEGORIES.map((category) => {
    const count = store.posts.filter((post) => post.published && post.category === category.slug)
      .length;
    return {
      ...category,
      count
    };
  });
}
