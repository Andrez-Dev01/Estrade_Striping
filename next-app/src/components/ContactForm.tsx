"use client";

import { FormEvent, useState } from "react";
import { BUSINESS, CONTACT } from "@/lib/content";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      email: String(data.get("email") || "").trim(),
      service: String(data.get("service") || "").trim(),
      notes: String(data.get("notes") || "").trim(),
    };

    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Request failed");
      }

      setStatus("success");
      setMessage(CONTACT.successMessage);
      form.reset();
    } catch {
      setStatus("error");
      setMessage(CONTACT.errorMessage);
    }
  }

  return (
    <section id="contact" className="section-pad bg-brand-blue-deep text-white">
      <div className="site-container grid gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-brand-orange">{CONTACT.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {CONTACT.heading}
          </h2>
          <p className="mt-4 max-w-lg text-white/80">{CONTACT.paragraph}</p>

          <div className="mt-8 space-y-3 text-sm">
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="block font-semibold hover:underline"
            >
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={`mailto:${BUSINESS.email}`}
              className="block font-semibold hover:underline"
            >
              {BUSINESS.email}
            </a>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-md border border-white/15 bg-white/5 p-6 backdrop-blur sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm sm:col-span-1">
              <span className="mb-1.5 block font-medium">Name</span>
              <input
                name="name"
                required
                autoComplete="name"
                className="w-full rounded-md border border-white/20 bg-brand-asphalt/40 px-3 py-2.5 text-white outline-none ring-brand-blue focus:ring-2"
              />
            </label>
            <label className="block text-sm sm:col-span-1">
              <span className="mb-1.5 block font-medium">Phone</span>
              <input
                name="phone"
                required
                type="tel"
                autoComplete="tel"
                className="w-full rounded-md border border-white/20 bg-brand-asphalt/40 px-3 py-2.5 text-white outline-none ring-brand-blue focus:ring-2"
              />
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="mb-1.5 block font-medium">Email</span>
              <input
                name="email"
                required
                type="email"
                autoComplete="email"
                className="w-full rounded-md border border-white/20 bg-brand-asphalt/40 px-3 py-2.5 text-white outline-none ring-brand-blue focus:ring-2"
              />
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="mb-1.5 block font-medium">What can we help with?</span>
              <select
                name="service"
                required
                defaultValue=""
                className="w-full rounded-md border border-white/20 bg-brand-asphalt/40 px-3 py-2.5 text-white outline-none ring-brand-blue focus:ring-2"
              >
                <option value="" disabled>
                  Select a service
                </option>
                {CONTACT.services.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="mb-1.5 block font-medium">
                Site notes (optional)
              </span>
              <textarea
                name="notes"
                rows={4}
                placeholder="City, lot size, timing, access notes…"
                className="w-full rounded-md border border-white/20 bg-brand-asphalt/40 px-3 py-2.5 text-white outline-none ring-brand-blue focus:ring-2"
              />
            </label>
          </div>

          <button
            type="submit"
            className="btn-primary mt-6 w-full bg-white text-brand-blue-deep hover:bg-brand-mist"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Sending…" : CONTACT.submitLabel}
          </button>
          <p className="mt-3 text-center text-xs text-white/65">
            {CONTACT.microcopy}
          </p>

          {message ? (
            <p
              className={`mt-4 rounded-md px-3 py-2 text-sm ${
                status === "success"
                  ? "bg-emerald-500/20 text-emerald-100"
                  : "bg-red-500/20 text-red-100"
              }`}
              role="status"
            >
              {message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
