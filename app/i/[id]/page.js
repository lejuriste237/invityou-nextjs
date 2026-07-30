import { notFound } from "next/navigation";
import { sql, mapInviteRow } from "@/lib/db";
import GuestClient from "./GuestClient";

export const dynamic = "force-dynamic";

async function getInvite(id) {
  const { rows } = await sql`SELECT * FROM invites WHERE id = ${id}`;
  return mapInviteRow(rows[0]);
}

export async function generateMetadata({ params }) {
  const invite = await getInvite(params.id.toUpperCase());
  if (!invite) return { title: "Invitation introuvable — INVITYOU" };
  return {
    title: `${invite.title} — INVITYOU`,
    description: invite.message || "Vous êtes invité(e) !",
  };
}

export default async function GuestPage({ params }) {
  const invite = await getInvite(params.id.toUpperCase());
  if (!invite) notFound();
  return <GuestClient invite={invite} />;
}
