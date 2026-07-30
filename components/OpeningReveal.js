"use client";
import { useState } from "react";
import { Mail, MailOpen, ScrollText, PartyPopper, Moon, Hand } from "lucide-react";
import { OPEN_STYLE_LABEL } from "@/lib/theme";

export default function OpeningReveal({ theme, children }) {
  const [opened, setOpened] = useState(false);
  const [removed, setRemoved] = useState(false);
  const style = theme.openStyle || "enveloppe";
  const [confettiDots] = useState(() =>
    Array.from({ length: 18 }, (_, i) => ({
      tx: (Math.random() - 0.5) * 280,
      ty: (Math.random() - 0.75) * 240,
      rot: Math.round(Math.random() * 360),
      color: [theme.accent, theme.accent2, "#F0A93A", "#E85D75"][i % 4],
      delay: Math.random() * 0.12,
    }))
  );

  const open = () => {
    if (opened) return;
    setOpened(true);
    setTimeout(() => setRemoved(true), 900);
  };

  return (
    <div className="relative w-full max-w-md mx-auto" style={{ minHeight: 420 }}>
      <div
        className="transition-all duration-700 ease-out"
        style={{ opacity: opened ? 1 : 0, transform: opened ? "scale(1)" : "scale(0.94)", pointerEvents: opened ? "auto" : "none" }}
      >
        {children}
      </div>

      {!removed && (
        <button
          onClick={open}
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-2xl overflow-hidden focus:outline-none focus:ring-2 group"
          style={{
            backgroundColor: theme.bg,
            opacity: opened ? 0 : 1,
            transition: "opacity 0.6s ease-out 0.15s",
            cursor: opened ? "default" : "pointer",
          }}
          aria-label="Ouvrir l'invitation"
        >
          {style === "rideau" && (
            <>
              <div className="absolute inset-y-0 left-0 w-1/2 transition-transform duration-700 ease-in" style={{ backgroundColor: "#1A1220", transform: opened ? "translateX(-100%)" : "translateX(0)" }} />
              <div className="absolute inset-y-0 right-0 w-1/2 transition-transform duration-700 ease-in" style={{ backgroundColor: "#1A1220", transform: opened ? "translateX(100%)" : "translateX(0)" }} />
              {[...Array(10)].map((_, i) => (
                <span key={i} className="absolute rounded-full" style={{ width: 2, height: 2, backgroundColor: "#F6EDF3", opacity: 0.6, top: `${(i * 37) % 90}%`, left: `${(i * 53) % 90}%` }} />
              ))}
              <Moon size={26} className="relative z-10" style={{ color: theme.accent }} />
              <p className="relative z-10 text-sm font-medium" style={{ color: "#F6EDF3", fontFamily: "'Inter', sans-serif" }}>Toucher pour révéler la soirée</p>
            </>
          )}

          {style === "parchemin" && (
            <div className="transition-transform duration-700 ease-in flex flex-col items-center gap-4" style={{ transform: opened ? "scaleY(0.05)" : "scaleY(1)" }}>
              <ScrollText size={30} style={{ color: theme.accent }} />
              <p className="text-sm font-medium" style={{ color: theme.text, fontFamily: "'Fraunces', serif" }}>Dérouler le parchemin</p>
              <p className="text-xs opacity-60" style={{ color: theme.text, fontFamily: "'Inter', sans-serif" }}>Touchez pour découvrir l'invitation</p>
            </div>
          )}

          {style === "confetti" && (
            <>
              <div className="absolute inset-0 pointer-events-none">
                {confettiDots.map((d, i) => (
                  <span
                    key={i}
                    className="absolute left-1/2 top-1/2 rounded-sm"
                    style={{
                      width: 6, height: 6, backgroundColor: d.color,
                      opacity: 0,
                      transform: opened ? `translate(${d.tx}px, ${d.ty}px) rotate(${d.rot}deg)` : "translate(0,0) rotate(0deg)",
                      transition: `transform 0.7s ease-out ${d.delay}s, opacity 0.5s ease-out ${d.delay}s`,
                      ...(opened ? { opacity: 1 } : {}),
                    }}
                  />
                ))}
              </div>
              <div style={{ opacity: opened ? 0 : 1, transform: opened ? "scale(1.3)" : "scale(1)", transition: "all 0.5s ease-out" }} className="flex flex-col items-center gap-3">
                <PartyPopper size={28} style={{ color: theme.accent }} />
                <p className="text-sm font-medium" style={{ color: theme.text, fontFamily: "'Inter', sans-serif" }}>Toucher pour faire la fête</p>
              </div>
            </>
          )}

          {(style === "enveloppe" || !["rideau", "parchemin", "confetti"].includes(style)) && (
            <div className="flex flex-col items-center gap-4 transition-all duration-700 ease-in" style={{ transform: opened ? "translateY(-24px) rotate(-4deg)" : "translateY(0) rotate(0deg)" }}>
              <div className="relative">
                <MailOpen size={30} style={{ color: theme.accent2, opacity: opened ? 1 : 0, transition: "opacity 0.3s" }} className="absolute inset-0" />
                <Mail size={30} style={{ color: theme.accent, opacity: opened ? 0 : 1, transition: "opacity 0.3s" }} />
              </div>
              <p className="text-sm font-medium" style={{ color: theme.text, fontFamily: "'Inter', sans-serif" }}>Toucher pour ouvrir l'enveloppe</p>
            </div>
          )}

          <span className="relative z-10 flex items-center gap-1 text-[10px] tracking-widest opacity-50 mt-1" style={{ color: style === "rideau" ? "#F6EDF3" : theme.text, fontFamily: "'IBM Plex Mono', monospace" }}>
            <Hand size={10} /> {OPEN_STYLE_LABEL[style]}
          </span>
        </button>
      )}
    </div>
  );
}
