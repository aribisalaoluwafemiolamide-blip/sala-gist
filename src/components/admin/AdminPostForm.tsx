"use client";

import { ChangeEvent, FormEvent, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES } from "@/lib/constants";

interface ExistingPost {
  _id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  coverImage: string;
  author: string;
  featured: boolean;
  trending: boolean;
  published: boolean;
  seoTitle?: string;
  seoDescription?: string;
  keywords?: string[];
}

interface Props {
  mode: "create" | "edit";
  postId?: string;
  initialPost?: ExistingPost;
}

export function AdminPostForm({ mode, postId, initialPost }: Props) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const [title, setTitle] = useState(initialPost?.title || "");
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt || "");
  const [content, setContent] = useState(initialPost?.content || "");
  const [category, setCategory] = useState(initialPost?.category || CATEGORIES[0].slug);
  const [tags, setTags] = useState(initialPost?.tags?.join(", ") || "");
  const [coverImage, setCoverImage] = useState(initialPost?.coverImage || "");
  const [author, setAuthor] = useState(initialPost?.author || "SalaSchoolGist Team");
  const [featured, setFeatured] = useState(initialPost?.featured || false);
  const [trending, setTrending] = useState(initialPost?.trending || false);
  const [published, setPublished] = useState(initialPost?.published ?? true);
  const [seoTitle, setSeoTitle] = useState(initialPost?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(initialPost?.seoDescription || "");
  const [keywords, setKeywords] = useState(initialPost?.keywords?.join(", ") || "");

  const heading = useMemo(
    () => (mode === "create" ? "Create New Article" : "Edit Article"),
    [mode]
  );

  async function uploadImage(file: File) {
    const formData = new FormData();
    formData.append("file", file);
    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Image upload failed.");
    }
    return data.url as string;
  }

  async function handleUploadClick() {
    fileInputRef.current?.click();
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    setUploading(true);
    setError("");
    try {
      const url = await uploadImage(file);
      setCoverImage(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = {
        title,
        excerpt,
        content,
        category,
        tags: tags
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        coverImage,
        author,
        featured,
        trending,
        published,
        seoTitle,
        seoDescription,
        keywords: keywords
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      };

      const endpoint = mode === "create" ? "/api/posts" : `/api/posts/${postId}`;
      const method = mode === "create" ? "POST" : "PUT";

      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(typeof data.message === "string" ? data.message : "Unable to save post.");
      }

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save post.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{heading}</h1>
      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Title</label>
          <input
            required
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-green dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Excerpt</label>
          <textarea
            required
            value={excerpt}
            onChange={(event) => setExcerpt(event.target.value)}
            rows={3}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-green dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Content (HTML supported)</label>
          <textarea
            required
            value={content}
            onChange={(event) => setContent(event.target.value)}
            rows={12}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-green dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">Category</label>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-green dark:border-slate-700 dark:bg-slate-950"
            >
              {CATEGORIES.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Author</label>
            <input
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
              className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-green dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Tags (comma separated)</label>
          <input
            value={tags}
            onChange={(event) => setTags(event.target.value)}
            className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-green dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Cover Image URL</label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              value={coverImage}
              onChange={(event) => setCoverImage(event.target.value)}
              className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-green dark:border-slate-700 dark:bg-slate-950"
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={handleUploadClick}
              disabled={uploading}
              className="h-11 rounded-xl border border-brand-green px-4 text-sm font-semibold text-brand-green transition hover:bg-brand-soft disabled:cursor-not-allowed disabled:opacity-70"
            >
              {uploading ? "Uploading..." : "Upload via Cloudinary"}
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">SEO Title</label>
            <input
              value={seoTitle}
              onChange={(event) => setSeoTitle(event.target.value)}
              className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-green dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">SEO Description</label>
            <input
              value={seoDescription}
              onChange={(event) => setSeoDescription(event.target.value)}
              className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-green dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">SEO Keywords (comma separated)</label>
          <input
            value={keywords}
            onChange={(event) => setKeywords(event.target.value)}
            className="h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-green dark:border-slate-700 dark:bg-slate-950"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={featured} onChange={() => setFeatured((v) => !v)} />
            Featured
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={trending} onChange={() => setTrending((v) => !v)} />
            Trending
          </label>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={published} onChange={() => setPublished((v) => !v)} />
            Published
          </label>
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-brand-green px-6 py-2 text-sm font-semibold text-white transition hover:bg-brand-accent disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Saving..." : mode === "create" ? "Create Post" : "Update Post"}
        </button>
      </form>
    </section>
  );
}
