import { NextRequest, NextResponse } from "next/server";

const CAL_API = "https://api.cal.com/v2";
const EVENT_TYPE_ID = process.env.CAL_EVENT_TYPE_ID ?? "3084204";

const calHeaders = {
  Authorization: `Bearer ${process.env.CAL_API_KEY}`,
  "cal-api-version": "2024-08-13",
  "Content-Type": "application/json",
};

// GET /api/cal?year=2026&month=5  →  Cal.com available slots for that month
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const year = parseInt(searchParams.get("year") ?? String(new Date().getFullYear()));
  const month = parseInt(searchParams.get("month") ?? String(new Date().getMonth() + 1));

  const startTime = new Date(year, month - 1, 1).toISOString();
  const endTime = new Date(year, month, 0, 23, 59, 59).toISOString();

  const res = await fetch(
    `${CAL_API}/slots/available?startTime=${startTime}&endTime=${endTime}&eventTypeId=${EVENT_TYPE_ID}`,
    { headers: calHeaders, next: { revalidate: 60 } }
  );

  const data = await res.json();
  console.log("[CAL SLOTS] status:", res.status, "slots keys:", Object.keys(data?.data?.slots ?? {}));
  if (!res.ok) return NextResponse.json({ error: data }, { status: res.status });
  return NextResponse.json(data);
}

// POST /api/cal  { start, name, email, timeZone }  →  create booking
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { start, name, email, timeZone } = body;

  const payload = {
    start,
    eventTypeId: Number(EVENT_TYPE_ID),
    attendee: { name, email, timeZone },
  };

  console.log("[CAL BOOK] payload:", JSON.stringify(payload));

  const res = await fetch(`${CAL_API}/bookings`, {
    method: "POST",
    headers: calHeaders,
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  console.log("[CAL BOOK] response status:", res.status, "data:", JSON.stringify(data));
  if (!res.ok) return NextResponse.json({ error: data }, { status: res.status });
  return NextResponse.json(data);
}
