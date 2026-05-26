"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS } from "@/lib/constants";
import { SearchBar } from "@/components/shared/SearchBar";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto max-w-7xl px-4 py-3 md:px-6">
        <div className="flex items-center gap-4">
          <Link href="/" className="shrink-0 text-2xl font-black text-brand-green">
            <span className="flex items-center gap-3">
              <Image
                src="/sala-logo.png"
                alt="SalaSchoolGist logo"
                width={50}
                height={50}
                className="h-11 w-11 rounded-full object-cover"
              />
              <span>
                SalaSchoolGist
                <span className="block text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-500">
                  salaschoolgist.ng
                </span>
              </span>
            </span>
          </Link>

          <div className="hidden flex-1 lg:block">
            <SearchBar compact />
          </div>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 lg:hidden dark:border-slate-700"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        <nav className="mt-3 hidden gap-2 overflow-x-auto pb-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === item.href
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-brand-green text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-brand-soft hover:text-brand-green dark:bg-slate-900 dark:text-slate-200"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {open && (
          <div className="mt-3 space-y-3 rounded-2xl border border-slate-200 bg-white p-4 lg:hidden dark:border-slate-800 dark:bg-slate-950">
            <SearchBar compact />
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium hover:border-brand-green hover:text-brand-green dark:border-slate-700"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
