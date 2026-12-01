import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import { getResendClient } from "@/lib/resend";

const NOTIFICATION_EMAIL = "iqbalsaid99@gmail.com";
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev";

const MAX = { name: 100, phone: 30, service: 120, description: 2000 };

// Best-effort limit per visitor IP: 5 requests every 10 minutes. It lives in this
// server process only, which is enough to stop a script hammering the form.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function tooManyRequests(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (times.every((time) => now - time >= WINDOW_MS)) hits.delete(key);
  }
  return recent.length > MAX_REQUESTS;
}

const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ");
const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooManyRequests(ip)) {
    return NextResponse.json({ error: "Too many requests. Please call or WhatsApp us." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);

  // Honeypot: real visitors never see or fill this field, bots usually do.
  if (text(body?.website, 200)) return NextResponse.json({ ok: true });

  const name = oneLine(text(body?.name, MAX.name));
  const phone = oneLine(text(body?.phone, MAX.phone));
  const service = oneLine(text(body?.service, MAX.service));
  const description = text(body?.description, MAX.description);

  if (!name || !phone || !service || !description) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }
  const digits = phone.replace(/\D/g, "");
  if (!/^\+?[\d\s()-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
    return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  }

  try {
    const supabase = getSupabaseServerClient();
    const { error: dbError } = await supabase
      .from("quote_requests")
      .insert({ name, phone, service, description });

    if (dbError) {
      console.error("Supabase insert failed:", dbError);
    }
  } catch (error) {
    console.error("Supabase not configured:", error);
  }

  try {
    const resend = getResendClient();
    await resend.emails.send({
      from: FROM_EMAIL,
      to: NOTIFICATION_EMAIL,
      subject: `New quote request — ${service}`,
      text: [
        "New quote request from the website:",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service needed: ${service}`,
        `Details: ${description}`,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Resend email failed:", error);
  }

  return NextResponse.json({ ok: true });
}
