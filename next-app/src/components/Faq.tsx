"use client";

import { useState } from "react";
import { BUSINESS, FAQ } from "@/lib/content";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad bg-white">
      <div className="site-container grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="eyebrow">{FAQ.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-brand-ink sm:text-4xl">
            {FAQ.heading}
          </h2>
          <p className="mt-4 text-brand-ink/70">{FAQ.paragraph}</p>

          <div className="mt-8 rounded-md border border-black/10 bg-brand-mist p-6">
            <h3 className="font-display text-xl font-semibold text-brand-ink">
              {FAQ.ctaHeading}
            </h3>
            <p className="mt-2 text-sm text-brand-ink/70">{FAQ.ctaParagraph}</p>
            <a href={`tel:${BUSINESS.phoneTel}`} className="btn-primary mt-5">
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="divide-y divide-black/10 border-y border-black/10">
          {FAQ.items.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  className="flex w-full items-start justify-between gap-4 py-5 text-left"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  <span className="font-semibold text-brand-ink">
                    {item.question}
                  </span>
                  <span className="mt-0.5 text-brand-blue" aria-hidden>
                    {open ? "−" : "+"}
                  </span>
                </button>
                {open ? (
                  <p className="pb-5 pr-8 text-sm leading-relaxed text-brand-ink/70">
                    {item.answer}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
