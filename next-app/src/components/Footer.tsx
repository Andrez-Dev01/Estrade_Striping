import Image from "next/image";
import Link from "next/link";
import { BUSINESS, NAV_LINKS } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white">
      <div className="site-container flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/media/Logo.png"
            alt=""
            width={56}
            height={56}
            className="h-14 w-14 rounded-md object-cover"
          />
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-brand-ink">
              {BUSINESS.name}
            </p>
            <p className="mt-0.5 text-sm text-brand-ink/60">
              © {new Date().getFullYear()} Estrada Striping · Central Valley, CA
            </p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-brand-ink/75">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-brand-blue">
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="hover:text-brand-blue"
          >
            Call
          </a>
          <Link href="/admin-demo" className="hover:text-brand-blue">
            Admin Demo
          </Link>
        </nav>
      </div>
    </footer>
  );
}
