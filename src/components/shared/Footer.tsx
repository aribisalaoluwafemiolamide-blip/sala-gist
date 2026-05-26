import Link from "next/link";
import Image from "next/image";
import { CATEGORIES, CONTACT_INFO } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4 md:px-6">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <Image
              src="/sala-logo.png"
              alt="SalaSchoolGist logo"
              width={48}
              height={48}
              className="h-12 w-12 rounded-full object-cover"
            />
            <h3 className="text-2xl font-black text-brand-green">SalaSchoolGist</h3>
          </div>
          <p className="mt-3 max-w-md text-sm text-slate-600 dark:text-slate-300">
            Nigeria&apos;s trusted source for admission updates, exam guides, scholarship alerts,
            and campus opportunities.
          </p>
          <ul className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li>Email: {CONTACT_INFO.email}</li>
            <li>Phone: {CONTACT_INFO.phone}</li>
            <li>Address: {CONTACT_INFO.address}</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">
            Explore
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <li>
              <Link href="/" className="hover:text-brand-green">
                Home
              </Link>
            </li>
            <li>
              <Link href="/search" className="hover:text-brand-green">
                Search
              </Link>
            </li>
            <li>
              <Link href="/admin/login" className="hover:text-brand-green">
                Admin
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">
            Categories
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            {CATEGORIES.slice(0, 6).map((item) => (
              <li key={item.slug}>
                <Link href={`/category/${item.slug}`} className="hover:text-brand-green">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500 dark:border-slate-800">
        © {new Date().getFullYear()} SalaSchoolGist. All rights reserved.
      </div>
    </footer>
  );
}
