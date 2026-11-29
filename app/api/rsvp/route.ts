import { NextResponse } from "next/server";

export const runtime = "nodejs";

type RsvpPayload = {
  guestName?: string;
  phone?: string;
  attendance?: "joyfully-accept" | "regretfully-decline";
  guests?: number;
  message?: string;
};

export async function POST(request: Request) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json(
      { error: "RSVP is not activated yet. Please contact the hosts directly for now." },
      { status: 503 }
    );
  }

  let payload: RsvpPayload;
  try {
    payload = (await request.json()) as RsvpPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const guestName = payload.guestName?.trim();
  const phone = payload.phone?.trim();
  const attendance = payload.attendance;
  const guests = Number(payload.guests ?? 1);
  const message = payload.message?.trim() ?? "";

  if (!guestName || guestName.length > 100 || !phone || phone.length > 20) {
    return NextResponse.json({ error: "Please provide a valid name and mobile number." }, { status: 400 });
  }
  if (attendance !== "joyfully-accept" && attendance !== "regretfully-decline") {
    return NextResponse.json({ error: "Please select your attendance response." }, { status: 400 });
  }
  if (!Number.isInteger(guests) || guests < 1 || guests > 6 || message.length > 500) {
    return NextResponse.json({ error: "Please check the guest count and message length." }, { status: 400 });
  }

  // New Supabase secret keys (sb_secret_...) are opaque API keys, not JWTs.
  // Send them only in the apikey header. Legacy service_role keys are JWTs
  // and continue to use the Authorization: Bearer header.
  const headers: Record<string, string> = {
    apikey: serviceRoleKey,
    "Content-Type": "application/json",
    Prefer: "return=minimal",
  };

  if (!serviceRoleKey.startsWith("sb_secret_")) {
    headers.Authorization = `Bearer ${serviceRoleKey}`;
  }

  const response = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/rsvps`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      guest_name: guestName,
      phone,
      attendance,
      guest_count: attendance === "joyfully-accept" ? guests : 0,
      message: message || null,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const errorDetails = await response.text();
    console.error("Supabase RSVP insert failed:", response.status, errorDetails);
    return NextResponse.json({ error: "We could not save your RSVP. Please try again later." }, { status: 502 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
