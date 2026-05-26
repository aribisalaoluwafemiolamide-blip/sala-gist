export type CategorySlug =
  | "jamb"
  | "waec"
  | "neco"
  | "post-utme"
  | "scholarships"
  | "universities"
  | "polytechnics"
  | "nysc"
  | "admission-lists";

export interface CategoryOption {
  name: string;
  slug: CategorySlug;
  description: string;
}

export interface PostListQuery {
  page?: number;
  limit?: number;
  category?: string;
  q?: string;
  featured?: boolean;
  trending?: boolean;
}
