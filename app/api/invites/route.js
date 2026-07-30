import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { sql, mapInviteRow } from "@/lib/db";
import { genId } from "@/lib/theme";

export async function GET() {
  const owner = cookies().get("invityou_owner")?.value;
  if (!owner) return NextResponse.json([]);
  const { rows } = await sql`
    SELECT * FROM invites WHERE owner_token = ${owner} ORDER BY created_at DESC
  `;
  return NextResponse.json(rows.map(mapInviteRow));
}

export async function POST(request) {
  const owner = cookies().get("invityou_owner")?.value || "anon";
  const body = await request.json();

  if (!body.type || !body.title) {
    return NextResponse.json({ error: "type et titre requis" }, { status: 400 });
  }

  const id = genId();
  await sql`
    INSERT INTO invites (
      id, owner_token, type, title, hosts, event_date, event_time,
      location, message, dress_code, rsvp_deadline, theme_key, map_link, gift_link
    ) VALUES (
      ${id}, ${owner}, ${body.type}, ${body.title}, ${body.hosts || ""},
      ${body.date || null}, ${body.time || ""}, ${body.location || ""},
      ${body.message || ""}, ${body.dressCode || ""}, ${body.rsvpDeadline || null},
      ${body.themeKey}, ${body.mapLink || ""}, ${body.giftLink || ""}
    )
  `;
  return NextResponse.json({ id });
}
