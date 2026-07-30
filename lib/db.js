import { sql } from "@vercel/postgres";

export { sql };

// Convertit une ligne SQL (snake_case) en objet JS (camelCase) utilisé par les composants
export function mapInviteRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    type: row.type,
    title: row.title,
    hosts: row.hosts || "",
    date: row.event_date ? new Date(row.event_date).toISOString().slice(0, 10) : "",
    time: row.event_time || "",
    location: row.location || "",
    message: row.message || "",
    dressCode: row.dress_code || "",
    rsvpDeadline: row.rsvp_deadline ? new Date(row.rsvp_deadline).toISOString().slice(0, 10) : "",
    themeKey: row.theme_key,
    mapLink: row.map_link || "",
    giftLink: row.gift_link || "",
    createdAt: row.created_at,
  };
}

export function mapRsvpRow(row) {
  return {
    id: row.id,
    name: row.name,
    response: row.response,
    guests: row.guests,
    message: row.message || "",
    respondedAt: row.responded_at,
  };
}
