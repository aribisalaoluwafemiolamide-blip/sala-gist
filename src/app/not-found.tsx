import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-green">404</p>
      <h1 className="mt-3 text-3xl font-black text-slate-900 dark:text-slate-100">Page Not Found</h1>
      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
        The page you are looking for may have moved or no longer exists.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-full bg-brand-green px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-accent"
      >
        Go to Homepage
      </Link>
    </div>
  );
}
