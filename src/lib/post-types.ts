export interface NewsPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  category: string;
  tags: string[];
  coverImage: string;
  author: string;
  featured: boolean;
  trending: boolean;
  published: boolean;
  publishedAt: string;
  views: number;
  readTime: string;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];
  createdAt?: string;
  updatedAt?: string;
}
