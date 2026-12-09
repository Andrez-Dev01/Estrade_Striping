import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { CONTACT } from "@/lib/content";
import {
  QUOTE_LIMITS,
  checkRateLimit,
  clampField,
  getClientIp,
  isValidEmail,
  isValidPhone,
  pruneRateLimitBuckets,
} from "@/lib/quotes";

type QuotePayload = {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  notes?: string;
  /** Honeypot — real users leave this empty. */
  company?: string;
};

const ALLOWED_SERVICES = new Set<string>(CONTACT.services);

export async function POST(request: Request) {
  pruneRateLimitBuckets();

  const ip = getClientIp(request);
  const rate = checkRateLimit(`quotes:${ip}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again shortly." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  let body: QuotePayload;
  try {
    body = (await request.json()) as QuotePayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const honeypot = clampField(
    String(body.company || ""),
    QUOTE_LIMITS.honeypot
  );
  // Silent success for bots — do not reveal the trap.
  if (honeypot) {
    return NextResponse.json({ ok: true, stored: "ignored" });
  }

  const name = clampField(String(body.name || ""), QUOTE_LIMITS.name);
  const phone = clampField(String(body.phone || ""), QUOTE_LIMITS.phone);
  const email = clampField(String(body.email || ""), QUOTE_LIMITS.email);
  const service = clampField(String(body.service || ""), QUOTE_LIMITS.service);
  const notes = clampField(String(body.notes || ""), QUOTE_LIMITS.notes);

  if (!name || !phone || !email || !service) {
    return NextResponse.json(
      { ok: false, error: "Name, phone, email, and service are required" },
      { status: 400 }
    );
  }

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { ok: false, error: "Enter a valid email address" },
      { status: 400 }
    );
  }

  if (!isValidPhone(phone)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Enter a valid phone number (at least 10 digits)",
      },
      { status: 400 }
    );
  }

  if (!ALLOWED_SERVICES.has(service)) {
    return NextResponse.json(
      { ok: false, error: "Select a valid service" },
      { status: 400 }
    );
  }

  const record = {
    name,
    phone,
    email,
    service,
    notes: notes || null,
    source: "website",
    created_at: new Date().toISOString(),
  };

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseKey) {
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { error } = await supabase.from("quote_requests").insert({
      name: record.name,
      phone: record.phone,
      email: record.email,
      service: record.service,
      notes: record.notes,
      source: record.source,
    });

    if (error) {
      console.error("Supabase insert failed", error);
      return NextResponse.json(
        { ok: false, error: "Could not save quote request" },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, stored: "supabase" });
  }

  // Local / pre-Supabase fallback so the customer-facing form still works.
  console.info("[quote_request]", record);
  return NextResponse.json({ ok: true, stored: "log" });
}
