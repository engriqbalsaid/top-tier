import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import { getResendClient } from "@/lib/resend";

const NOTIFICATION_EMAIL = "iqbalsaid99@gmail.com";
const FROM_EMAIL = process.env.RESEND_FROM_EMAIL ?? "onboarding@resend.dev";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
  const service = typeof body?.service === "string" ? body.service.trim() : "";
  const description = typeof body?.description === "string" ? body.description.trim() : "";

  if (!name || !phone || !service || !description) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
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
