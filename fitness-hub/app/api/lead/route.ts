import { NextResponse } from "next/server";
import { PLANS } from "@/lib/site";

export const runtime = "nodejs";

const PHONE_RE = /^[0-9+\-\s()]{8,20}$/;
const VALID_PLANS = new Set(PLANS.map((p) => p.waLabel));

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max) : "";
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Honeypot: pretend success so bots move on.
  if (clean(body.company, 100)) return NextResponse.json({ ok: true, stored: false });

  const name = clean(body.name, 80);
  const phone = clean(body.phone, 20);
  const plan = clean(body.plan, 40);
  const partner = clean(body.partner, 80);
  const source = clean(body.source, 60) || "website";

  if (name.length < 2 || !PHONE_RE.test(phone) || !VALID_PLANS.has(plan)) {
    return NextResponse.json({ ok: false, error: "Invalid details" }, { status: 400 });
  }

  const webhook = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!webhook) {
    // Not configured yet: leads still reach the team through WhatsApp.
    return NextResponse.json({ ok: true, stored: false });
  }

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        timestamp: new Date().toISOString(),
        name,
        phone,
        plan,
        partner,
        source,
        secret: process.env.LEAD_WEBHOOK_SECRET || undefined,
      }),
      redirect: "follow",
      signal: ctrl.signal,
    });
    return NextResponse.json({ ok: true, stored: res.ok });
  } catch {
    return NextResponse.json({ ok: true, stored: false });
  } finally {
    clearTimeout(timer);
  }
}
