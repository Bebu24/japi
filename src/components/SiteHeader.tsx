"use client";

import { useState } from "react";
import type { MouseEvent } from "react";
import Image from "next/image";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { categories } from "@/lib/products";
import { site } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  const handleNav = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleHome = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-japi-navy/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3">
        <a href="#top" onClick={handleHome} className="flex items-center gap-3">
          <Image
            src="/japi-logo.jpg"
            alt="Japi"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="font-display text-xl text-japi-navy">
            {site.name}
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-5 md:flex">
          {categories.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              onClick={(e) => handleNav(e, c.id)}
              className="text-sm font-semibold text-japi-navy transition-colors hover:text-japi-rose"
            >
              {c.navLabel ?? c.label}
            </a>
          ))}
          <WhatsAppCTA />
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menú"
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-japi-navy outline-none focus-visible:ring-2 focus-visible:ring-japi-rose focus-visible:ring-offset-2 md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-japi-navy/10 bg-white md:hidden">
          <nav className="mx-auto flex max-w-5xl flex-col px-6 py-2">
            {categories.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                onClick={(e) => handleNav(e, c.id)}
                className="py-2 font-semibold text-japi-navy"
              >
                {c.label}
              </a>
            ))}
            <WhatsAppCTA className="my-3 w-full" />
          </nav>
        </div>
      )}
    </header>
  );
}