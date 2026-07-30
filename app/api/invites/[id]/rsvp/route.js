import { NextResponse } from "next/server";
import { sql, mapRsvpRow } from "@/lib/db";

export async function GET(request, { params }) {
  const { rows } = await sql`
    SELECT * FROM rsvps WHERE invite_id = ${params.id} ORDER BY responded_at DESC
  `;
  return NextResponse.json(rows.map(mapRsvpRow));
}

export async function POST(request, { params }) {
  const body = await request.json();
  if (!body.name || !body.response) {
    return NextResponse.json({ error: "nom et réponse requis" }, { status: 400 });
  }
  await sql`
    INSERT INTO rsvps (invite_id, name, response, guests, message)
    VALUES (${params.id}, ${body.name}, ${body.response}, ${body.guests || 1}, ${body.message || ""})
  `;
  return NextResponse.json({ ok: true });
}
