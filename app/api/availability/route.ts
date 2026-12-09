import { NextRequest, NextResponse } from "next/server";
import {
  BUSINESS_HOURS,
  SERVICES,
  SLOT_INTERVAL_MINUTES,
} from "@/lib/booking-config";
import { getSupabase } from "@/lib/supabase";
function mins(t: string) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}
function clock(n: number) {
  return `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
}
export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date") || "";
  const serviceId = req.nextUrl.searchParams.get("service") || "";
  const service = SERVICES.find((s) => s.id === serviceId);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !service)
    return NextResponse.json(
      { error: "Data ou serviço inválido." },
      { status: 400 },
    );
  const day = new Date(`${date}T12:00:00`).getDay();
  const hours = BUSINESS_HOURS[day];
  if (!hours) return NextResponse.json({ slots: [] });
  try {
    const db = getSupabase();
    const { data, error } = await db
      .from("bookings")
      .select("start_time,duration_minutes")
      .eq("booking_date", date)
      .neq("status", "cancelled");
    if (error) throw error;
    const now = new Date();
    const today = now.toLocaleDateString("en-CA");
    const start = mins(hours.start),
      end = mins(hours.end);
    const slots = [];
    for (
      let t = start;
      t + service.duration <= end;
      t += SLOT_INTERVAL_MINUTES
    ) {
      const time = clock(t);
      const overlap = (data || []).some((b) => {
        const bStart = mins(b.start_time.slice(0, 5));
        return t < bStart + b.duration_minutes && t + service.duration > bStart;
      });
      const inPast =
        date < today ||
        (date === today && t <= now.getHours() * 60 + now.getMinutes());
      slots.push({ time, available: !overlap && !inPast });
    }
    return NextResponse.json({ slots });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      {
        error:
          "Agendamento online ainda não configurado. Entre em contato pelo WhatsApp.",
      },
      { status: 503 },
    );
  }
}
