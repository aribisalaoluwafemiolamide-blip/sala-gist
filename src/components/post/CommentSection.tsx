"use client";

import { FormEvent, useState } from "react";
import { formatDate } from "@/lib/utils";

interface CommentItem {
  id: string;
  name: string;
  content: string;
  createdAt: string;
}

interface Props {
  postId: string;
  initialComments: CommentItem[];
}

export function CommentSection({ postId, initialComments }: Props) {
  const [comments, setComments] = useState(initialComments);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId, name, email, content })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to submit comment.");
      }

      const newComment: CommentItem = {
        id: data.comment.id,
        name: data.comment.name,
        content: data.comment.content,
        createdAt: data.comment.createdAt
      };

      setComments((prev) => [newComment, ...prev]);
      setName("");
      setEmail("");
      setContent("");
      setMessage("Comment posted successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit comment.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
        Comments ({comments.length})
      </h3>

      <form onSubmit={onSubmit} className="mt-5 space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-green dark:border-slate-700 dark:bg-slate-950"
          />
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Your email (optional)"
            type="email"
            className="h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-brand-green dark:border-slate-700 dark:bg-slate-950"
          />
        </div>
        <textarea
          required
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Write your comment..."
          rows={4}
          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-brand-green dark:border-slate-700 dark:bg-slate-950"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-brand-green px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-accent disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Posting..." : "Post Comment"}
        </button>
        {message && <p className="text-sm text-brand-green">{message}</p>}
        {error && <p className="text-sm text-red-500">{error}</p>}
      </form>

      <div className="mt-8 space-y-4">
        {comments.map((comment) => (
          <article
            key={comment.id}
            className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {comment.name}
              </h4>
              <span className="text-xs text-slate-500">{formatDate(comment.createdAt)}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {comment.content}
            </p>
          </article>
        ))}

        {comments.length === 0 && (
          <p className="text-sm text-slate-500">No comments yet. Be the first to comment.</p>
        )}
      </div>
    </section>
  );
}
