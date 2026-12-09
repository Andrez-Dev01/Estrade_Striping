import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

type QuotePayload = {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  notes?: string;
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let body: QuotePayload;

  try {
    body = (await request.json()) as QuotePayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const name = String(body.name || "").trim();
  const phone = String(body.phone || "").trim();
  const email = String(body.email || "").trim();
  const service = String(body.service || "").trim();
  const notes = String(body.notes || "").trim();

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
