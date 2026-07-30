"use client";
import { CalendarClock, MapPin, Navigation, Gift } from "lucide-react";
import { EVENT_TYPES, themeFor, fmtDate } from "@/lib/theme";
import Motif from "./Motif";
import Countdown from "./Countdown";

export default function InvitationCard({ invite, sealed }) {
  const theme = themeFor(invite);
  const meta = EVENT_TYPES.find((e) => e.key === invite.type) || EVENT_TYPES[3];
  return (
    <div
      className="relative w-full max-w-md mx-auto p-8 sm:p-10 shadow-2xl overflow-hidden"
      style={{ backgroundColor: theme.card, color: theme.text, borderRadius: theme.radius, border: `1px solid ${theme.accent}33` }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-1.5"
        style={{ background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2})` }}
      />
      {sealed && (
        <div
          className="seal-stamp absolute -top-3 -right-3 w-16 h-16 rounded-full flex items-center justify-center text-[10px] font-bold tracking-widest shadow-lg"
          style={{ backgroundColor: theme.accent2, color: theme.card }}
        >
          ENVOYÉ
        </div>
      )}
      <div className="flex justify-center mb-4">
        <Motif type={invite.type} accent={theme.accent} accent2={theme.accent2} />
      </div>
      <p className="text-center text-[11px] font-semibold tracking-[0.2em] mb-2" style={{ color: theme.accent2, fontFamily: "'Inter', sans-serif" }}>
        {meta.eyebrow}
      </p>
      <h2 className="text-center text-3xl sm:text-4xl mb-4 leading-tight" style={{ fontFamily: "'Fraunces', serif", color: theme.text }}>
        {invite.title || "Votre titre ici"}
      </h2>
      {invite.hosts && (
        <p className="text-center text-sm mb-6 opacity-80" style={{ fontFamily: "'Inter', sans-serif" }}>{invite.hosts}</p>
      )}
      {invite.message && (
        <p className="text-center text-sm italic mb-6 leading-relaxed opacity-90" style={{ fontFamily: "'Fraunces', serif" }}>
          "{invite.message}"
        </p>
      )}
      <div className="space-y-3 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
        {invite.date && (
          <div className="flex items-center gap-3 justify-center">
            <CalendarClock size={16} style={{ color: theme.accent }} />
            <span className="capitalize">{fmtDate(invite.date)}{invite.time ? ` · ${invite.time}` : ""}</span>
          </div>
        )}
        {invite.location && (
          <div className="flex items-center gap-3 justify-center text-center">
            <MapPin size={16} style={{ color: theme.accent }} />
            <span>{invite.location}</span>
          </div>
        )}
      </div>
      {(invite.dressCode || invite.rsvpDeadline) && (
        <div className="mt-6 pt-4 text-xs text-center space-y-1 opacity-80" style={{ borderTop: `1px dashed ${theme.accent}66`, fontFamily: "'IBM Plex Mono', monospace" }}>
          {invite.dressCode && <p>TENUE : {invite.dressCode}</p>}
          {invite.rsvpDeadline && <p>RSVP AVANT LE {fmtDate(invite.rsvpDeadline)}</p>}
        </div>
      )}
      {invite.date && <Countdown dateStr={invite.date} timeStr={invite.time} accent={theme.accent} accent2={theme.accent2} text={theme.text} />}
      {(invite.location || invite.giftLink) && (
        <div className="flex flex-wrap justify-center gap-2 mt-6">
          {invite.location && (
            <a
              href={invite.mapLink || `https://www.google.com/maps/search/${encodeURIComponent(invite.location)}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-full font-medium transition-opacity hover:opacity-80"
              style={{ backgroundColor: theme.accent, color: theme.card }}
            >
              <Navigation size={12} /> Itinéraire
            </a>
          )}
          {invite.giftLink && (
            <a
              href={invite.giftLink}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-full font-medium transition-opacity hover:opacity-80"
              style={{ backgroundColor: theme.accent2, color: theme.card }}
            >
              <Gift size={12} /> Cagnotte
            </a>
          )}
        </div>
      )}
    </div>
  );
}
