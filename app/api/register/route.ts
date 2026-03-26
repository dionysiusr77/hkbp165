import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type RegistrationPayload = {
  fullName?: string;
  email?: string;
  phone?: string;
  city?: string;
  churchName?: string;
  attendeeCategory?: string;
  ticketType?: string;
  notes?: string;
};

function sanitize(value: unknown, maxLength: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RegistrationPayload;
    const fullName = sanitize(body.fullName, 120);
    const email = sanitize(body.email, 120).toLowerCase();
    const phone = sanitize(body.phone, 40);
    const city = sanitize(body.city, 80);
    const churchName = sanitize(body.churchName, 120);
    const attendeeCategory = sanitize(body.attendeeCategory, 40);
    const ticketType = sanitize(body.ticketType, 40);
    const notes = sanitize(body.notes, 1000);

    if (!fullName || !email || !phone || !city || !attendeeCategory || !ticketType) {
      return NextResponse.json({ ok: false, message: "Mohon lengkapi field wajib terlebih dahulu." }, { status: 400 });
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ ok: false, message: "Format email belum valid." }, { status: 400 });
    }

    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("registrations").insert({
      full_name: fullName,
      email,
      phone,
      city,
      church_name: churchName || null,
      attendee_category: attendeeCategory,
      ticket_type: ticketType,
      notes: notes || null,
      status: "pending"
    });

    if (error) {
      console.error("Supabase insert error", error);
      return NextResponse.json({ ok: false, message: "Registrasi gagal disimpan. Cek tabel atau environment Supabase." }, { status: 500 });
    }

    return NextResponse.json({ ok: true, message: "Registrasi berhasil dikirim. Panitia dapat meninjau data Anda di dashboard Supabase." });
  } catch (error) {
    console.error("Registration route error", error);
    return NextResponse.json({ ok: false, message: "Server belum siap. Pastikan environment variable sudah diisi di Vercel." }, { status: 500 });
  }
}
