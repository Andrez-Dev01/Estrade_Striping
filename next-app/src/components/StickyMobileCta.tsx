import { BUSINESS } from "@/lib/content";

/** Persistent call bar on small screens — primary conversion path for field leads. */
export function StickyMobileCta() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 lg:hidden">
      <div className="pointer-events-auto border-t border-black/10 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(6,7,10,0.12)] backdrop-blur-md pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-site items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-sm font-semibold text-brand-ink">
              Free estimate
            </p>
            <p className="truncate text-xs text-brand-ink/60">
              Call Jose · {BUSINESS.phoneDisplay}
            </p>
          </div>
          <a
            href={`tel:${BUSINESS.phoneTel}`}
            className="btn-primary shrink-0 px-5 py-2.5 text-sm"
          >
            Call now
          </a>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center justify-center rounded-md border border-brand-blue/25 bg-brand-blue/5 px-4 py-2.5 text-sm font-semibold text-brand-blue transition hover:bg-brand-blue/10"
          >
            Form
          </a>
        </div>
      </div>
    </div>
  );
}
