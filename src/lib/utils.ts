import { format } from "date-fns";
import slugify from "slugify";
import { CATEGORIES } from "@/lib/constants";

export function formatDate(date: Date | string) {
  return format(new Date(date), "dd MMM yyyy");
}

export function makeSlug(text: string) {
  return slugify(text, {
    lower: true,
    strict: true,
    trim: true
  });
}

export function estimateReadTime(content: string) {
  const words = content.replace(/<[^>]*>/g, "").split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 220));
  return `${minutes} min read`;
}

export function absoluteUrl(path: string) {
  const root = process.env.NEXT_PUBLIC_SITE_URL || "https://salaschoolgist.ng";
  return `${root}${path}`;
}

export function getCategoryName(slug: string) {
  return CATEGORIES.find((item) => item.slug === slug)?.name || slug;
}
