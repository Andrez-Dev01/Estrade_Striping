"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BUSINESS, NAV_LINKS } from "@/lib/content";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur-md">
      <div className="site-container flex items-center justify-between gap-4 py-3">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Image
            src="/media/Logo.png"
            alt={`${BUSINESS.name} logo`}
            width={88}
            height={88}
            className="h-14 w-14 rounded-md object-cover sm:h-16 sm:w-16"
            priority
          />
          <div className="min-w-0">
            <p className="font-display text-lg font-bold leading-none tracking-tight text-brand-ink sm:text-xl">
              ESTRADA
            </p>
            <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-brand-blue sm:text-xs">
              {BUSINESS.tagline}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-brand-ink/75 transition hover:text-brand-blue"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="btn-primary py-2.5 text-sm"
          >
            Call {BUSINESS.phoneDisplay}
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border border-black/15 px-3 py-2 text-sm font-semibold text-brand-ink transition hover:bg-brand-mist lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-black/10 bg-white lg:hidden"
        >
          <nav
            className="site-container flex flex-col gap-1 py-3"
            aria-label="Mobile"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-3 text-sm font-semibold text-brand-ink hover:bg-brand-mist"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="btn-primary mt-2"
              onClick={() => setOpen(false)}
            >
              Call {BUSINESS.phoneDisplay}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
