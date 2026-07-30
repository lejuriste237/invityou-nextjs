"use client";
import { useCallback, useEffect, useState } from "react";
import { Heart, PartyPopper, CalendarClock, Moon, Trash2, Mail, ClipboardList, Loader2, QrCode } from "lucide-react";
import { EVENT_TYPES, themeFor, INK_SOFT, INK_LINE, PAPER, GOLD } from "@/lib/theme";
import InvitationCard from "./InvitationCard";
import OpeningReveal from "./OpeningReveal";

const ICONS = { mariage: Heart, anniversaire: PartyPopper, rendezvous: Moon, autre: CalendarClock };

function RsvpBadge({ value }) {
  const map = {
    oui: { label: "Oui", color: "#3B5641", bg: "#3B564133" },
    non: { label: "Non", color: "#8B4A5C", bg: "#8B4A5C33" },
    peutetre: { label: "Peut-être", color: "#B08D57", bg: "#B08D5733" },
  };
  const v = map[value] || map.peutetre;
  return <span className="text-[10px] font-semibold px-2 py-1 rounded-full tracking-wide" style={{ color: v.color, backgroundColor: v.bg }}>{v.label.toUpperCase()}</span>;
}

export default function MyInvites() {
  const [invites, setInvites] = useState(null);
  const [openId, setOpenId] = useState(null);
  const [rsvps, setRsvps] = useState([]);
  const [loadingRsvp, setLoadingRsvp] = useState(false);

  const refresh = useCallback(async () => {
    const res = await fetch("/api/invites");
    const data = await res.json();
    setInvites(data);
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const openRsvp = async (id) => {
    setOpenId(id);
    setLoadingRsvp(true);
    const res = await fetch(`/api/invites/${id}/rsvp`);
    setRsvps(res.ok ? await res.json() : []);
    setLoadingRsvp(false);
  };

  const remove = async (id) => {
    await fetch(`/api/invites/${id}`, { method: "DELETE" });
    setInvites((list) => list.filter((x) => x.id !== id));
    if (openId === id) setOpenId(null);
  };

  if (invites === null) {
    return <div className="flex justify-center py-20"><Loader2 className="animate-spin" style={{ color: GOLD }} /></div>;
  }
  if (invites.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4">
        <Mail size={32} style={{ color: "#8A7F96" }} className="mx-auto mb-4" />
        <h3 className="text-xl mb-2" style={{ fontFamily: "'Fraunces', serif", color: PAPER }}>Aucune invitation pour l'instant</h3>
        <p className="text-sm opacity-60" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>Créez votre première carte depuis l'onglet Atelier.</p>
      </div>
    );
  }

  const openInvite = invites.find((i) => i.id === openId) || null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 grid md:grid-cols-[1fr_1.2fr] gap-8">
      <div className="space-y-3">
        {invites.map((inv) => {
          const meta = EVENT_TYPES.find((e) => e.key === inv.type) || EVENT_TYPES[3];
          const Icon = ICONS[inv.type] || CalendarClock;
          const theme = themeFor(inv);
          const active = openId === inv.id;
          return (
            <button
              key={inv.id}
              onClick={() => openRsvp(inv.id)}
              className="w-full text-left p-4 rounded-xl flex items-center gap-3 transition-colors"
              style={{ backgroundColor: active ? INK_SOFT : "transparent", border: `1px solid ${active ? GOLD : INK_LINE}` }}
            >
              <span className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: theme.accent + "33" }}>
                <Icon size={16} style={{ color: theme.accent }} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium truncate" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>{inv.title || "Sans titre"}</span>
                <span className="block text-xs opacity-50 truncate" style={{ color: PAPER, fontFamily: "'IBM Plex Mono', monospace" }}>{inv.id}</span>
              </span>
              <Trash2 size={15} style={{ color: "#B8AEC2" }} onClick={(e) => { e.stopPropagation(); remove(inv.id); }} className="shrink-0 hover:text-red-400 transition-colors" />
            </button>
          );
        })}
      </div>

      <div>
        {!openInvite && (
          <div className="h-full flex items-center justify-center py-20 opacity-50 text-sm" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>
            Sélectionnez une invitation pour voir les réponses
          </div>
        )}
        {openInvite && (
          <div>
            <OpeningReveal theme={themeFor(openInvite)}>
              <InvitationCard invite={openInvite} />
            </OpeningReveal>
            <div className="flex items-center justify-center gap-2 mt-4 text-xs opacity-60" style={{ color: PAPER, fontFamily: "'IBM Plex Mono', monospace" }}>
              <QrCode size={13} /> Code : {openInvite.id}
            </div>
            <div className="mt-6">
              <h4 className="flex items-center gap-2 text-sm font-medium mb-3" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>
                <ClipboardList size={16} style={{ color: GOLD }} /> Réponses ({rsvps.length})
              </h4>
              {loadingRsvp ? (
                <Loader2 className="animate-spin" size={18} style={{ color: GOLD }} />
              ) : rsvps.length === 0 ? (
                <p className="text-sm opacity-50" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>Aucune réponse pour le moment.</p>
              ) : (
                <div className="space-y-2">
                  {rsvps.map((r) => (
                    <div key={r.id} className="p-3 rounded-lg flex items-center justify-between gap-3" style={{ backgroundColor: INK_SOFT, border: `1px solid ${INK_LINE}` }}>
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>{r.name}</p>
                        {r.message && <p className="text-xs opacity-60 truncate" style={{ color: PAPER }}>{r.message}</p>}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {r.guests > 1 && <span className="text-xs opacity-60" style={{ color: PAPER }}>×{r.guests}</span>}
                        <RsvpBadge value={r.response} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
