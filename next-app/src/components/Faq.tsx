"use client";

import { useState } from "react";
import { BUSINESS, FAQ } from "@/lib/content";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad bg-white">
      <div className="site-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="eyebrow">{FAQ.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-brand-ink text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            {FAQ.heading}
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-brand-ink/70 sm:text-lg">
            {FAQ.paragraph}
          </p>

          <div className="mt-10 rounded-md border border-black/10 bg-brand-mist p-6 shadow-soft sm:p-7">
            <h3 className="font-display text-xl font-semibold tracking-tight text-brand-ink">
              {FAQ.ctaHeading}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-ink/70">
              {FAQ.ctaParagraph}
            </p>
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
                  className="flex w-full items-start justify-between gap-4 py-5 text-left transition hover:text-brand-blue"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  <span className="font-semibold text-brand-ink">
                    {item.question}
                  </span>
                  <span
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-sm font-bold text-brand-blue"
                    aria-hidden
                  >
                    {open ? "−" : "+"}
                  </span>
                </button>
                {open ? (
                  <p className="pb-5 pr-10 text-sm leading-relaxed text-brand-ink/70 animate-fade-up">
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
