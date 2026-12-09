import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_HOURS, SERVICES } from "@/lib/booking-config";
import { getSupabase } from "@/lib/supabase";
function mins(t: string) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { service, date, time, name, phone, notes } = body;
    const selected = SERVICES.find((s) => s.id === service);
    if (
      !selected ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !/^\d{2}:\d{2}$/.test(time) ||
      typeof name !== "string" ||
      name.trim().length < 2 ||
      typeof phone !== "string" ||
      phone.replace(/\D/g, "").length < 10
    )
      return NextResponse.json(
        { error: "Confira os dados informados." },
        { status: 400 },
      );
    const hours = BUSINESS_HOURS[new Date(`${date}T12:00:00`).getDay()];
    if (
      !hours ||
      mins(time) < mins(hours.start) ||
      mins(time) + selected.duration > mins(hours.end)
    )
      return NextResponse.json(
        { error: "Esse horário está fora do expediente." },
        { status: 400 },
      );
    const db = getSupabase();
    const { data: existing, error: readError } = await db
      .from("bookings")
      .select("start_time,duration_minutes")
      .eq("booking_date", date)
      .neq("status", "cancelled");
    if (readError) throw readError;
    const start = mins(time);
    const clash = (existing || []).some(
      (b) =>
        start < mins(b.start_time.slice(0, 5)) + b.duration_minutes &&
        start + selected.duration > mins(b.start_time.slice(0, 5)),
    );
    if (clash)
      return NextResponse.json(
        { error: "Este horário acabou de ser reservado. Escolha outro." },
        { status: 409 },
      );
    const { error } = await db
      .from("bookings")
      .insert({
        customer_name: name.trim(),
        phone: phone.trim(),
        service_id: selected.id,
        service_name: selected.name,
        booking_date: date,
        start_time: time,
        duration_minutes: selected.duration,
        notes: typeof notes === "string" ? notes.trim().slice(0, 1000) : "",
        status: "pending",
      });
    if (error) throw error;
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      {
        error:
          "Não foi possível registrar. Verifique a configuração do banco ou tente pelo WhatsApp.",
      },
      { status: 503 },
    );
  }
}
