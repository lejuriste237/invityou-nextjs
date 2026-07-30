import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { sql, mapInviteRow } from "@/lib/db";

export async function GET(request, { params }) {
  const { rows } = await sql`SELECT * FROM invites WHERE id = ${params.id}`;
  if (!rows[0]) {
    return NextResponse.json({ error: "Invitation introuvable" }, { status: 404 });
  }
  return NextResponse.json(mapInviteRow(rows[0]));
}

export async function DELETE(request, { params }) {
  const owner = cookies().get("invityou_owner")?.value;
  await sql`DELETE FROM invites WHERE id = ${params.id} AND owner_token = ${owner}`;
  return NextResponse.json({ ok: true });
}
