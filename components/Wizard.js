"use client";
import { useState } from "react";
import {
  Heart, PartyPopper, CalendarClock, Moon, ChevronLeft, ChevronRight,
  Send, Copy, Check, Plus, Loader2,
} from "lucide-react";
import { EVENT_TYPES, THEMES, INK, INK_SOFT, INK_LINE, PAPER, GOLD } from "@/lib/theme";
import { Field, FieldArea } from "./Fields";
import InvitationCard from "./InvitationCard";

const ICONS = { mariage: Heart, anniversaire: PartyPopper, rendezvous: Moon, autre: CalendarClock };
const STEPS = ["Occasion", "Détails", "Thème", "Aperçu & envoi"];

export default function Wizard({ onCreated }) {
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [sealedInvite, setSealedInvite] = useState(null);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    type: "", title: "", hosts: "", date: "", time: "", location: "",
    message: "", dressCode: "", rsvpDeadline: "", themeKey: "",
    mapLink: "", giftLink: "",
  });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const canNext = () => {
    if (step === 0) return !!form.type;
    if (step === 1) return form.title.trim().length > 0;
    if (step === 2) return !!form.themeKey;
    return true;
  };

  const chooseType = (key) => {
    set("type", key);
    set("themeKey", THEMES[key][0].key);
  };

  const handleSeal = async () => {
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/invites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Échec de l'enregistrement");
      const { id } = await res.json();
      setSealedInvite({ ...form, id });
      onCreated && onCreated();
    } catch (e) {
      console.error(e);
      setError("Impossible d'enregistrer l'invitation. Vérifie que la base de données est bien connectée.");
    } finally {
      setSaving(false);
    }
  };

  const resetAll = () => {
    setForm({ type: "", title: "", hosts: "", date: "", time: "", location: "", message: "", dressCode: "", rsvpDeadline: "", themeKey: "", mapLink: "", giftLink: "" });
    setSealedInvite(null);
    setStep(0);
  };

  if (sealedInvite) {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://invityou.vercel.app";
    const link = `${origin}/i/${sealedInvite.id}`;
    return (
      <div className="max-w-2xl mx-auto px-4 py-10 animate-fadeSlide">
        <div className="text-center mb-8">
          <p className="text-xs tracking-[0.25em] font-semibold" style={{ color: GOLD, fontFamily: "'Inter', sans-serif" }}>SCELLÉE ET PRÊTE</p>
          <h2 className="text-3xl mt-2" style={{ fontFamily: "'Fraunces', serif", color: PAPER }}>Votre invitation est prête à partir</h2>
        </div>
        <InvitationCard invite={sealedInvite} sealed />
        <div className="max-w-md mx-auto mt-6 p-4 flex items-center gap-4" style={{ backgroundColor: INK_SOFT, border: `1px solid ${INK_LINE}`, borderRadius: "0.75rem" }}>
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=88x88&data=${encodeURIComponent(link)}`}
            alt="QR code de l'invitation" width={72} height={72}
            className="rounded-md shrink-0" style={{ backgroundColor: "#fff", padding: 4 }}
          />
          <div className="min-w-0 flex-1">
            <p className="text-[10px] tracking-widest mb-1" style={{ color: "#9A8FA6", fontFamily: "'IBM Plex Mono', monospace" }}>LIEN DE L'INVITATION</p>
            <p className="truncate text-sm mb-2" style={{ color: PAPER, fontFamily: "'IBM Plex Mono', monospace" }}>{link}</p>
            <button
              onClick={() => { navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 1800); }}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors"
              style={{ backgroundColor: copied ? "#3B5641" : GOLD, color: INK }}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copié" : "Copier le lien"}
            </button>
          </div>
        </div>
        <div className="flex justify-center gap-3 mt-8">
          <button onClick={resetAll} className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border transition-colors" style={{ borderColor: INK_LINE, color: PAPER }}>
            <Plus size={16} /> Nouvelle invitation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center justify-center gap-2 mb-10 flex-wrap">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-colors"
                style={{ backgroundColor: i <= step ? GOLD : "transparent", color: i <= step ? INK : "#9A8FA6", border: `1px solid ${i <= step ? GOLD : INK_LINE}`, fontFamily: "'IBM Plex Mono', monospace" }}
              >
                {i + 1}
              </span>
              <span className="text-xs hidden sm:inline" style={{ color: i <= step ? PAPER : "#8A7F96", fontFamily: "'Inter', sans-serif" }}>{label}</span>
            </div>
            {i < STEPS.length - 1 && <div className="w-6 sm:w-10 h-px" style={{ backgroundColor: INK_LINE }} />}
          </div>
        ))}
      </div>

      <div key={step} className="animate-fadeSlide">
        {step === 0 && (
          <div>
            <h2 className="text-2xl mb-1 text-center" style={{ fontFamily: "'Fraunces', serif", color: PAPER }}>Quelle est l'occasion ?</h2>
            <p className="text-center text-sm mb-8 opacity-60" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>Le choix de l'univers de votre carte</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {EVENT_TYPES.map((et) => {
                const Icon = ICONS[et.key];
                const active = form.type === et.key;
                return (
                  <button
                    key={et.key}
                    onClick={() => chooseType(et.key)}
                    className="p-5 rounded-xl text-left transition-all"
                    style={{ backgroundColor: active ? INK_SOFT : "transparent", border: `1px solid ${active ? GOLD : INK_LINE}` }}
                  >
                    <Icon size={22} style={{ color: active ? GOLD : "#B8AEC2" }} />
                    <p className="mt-3 text-sm font-medium" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>{et.label}</p>
                    <p className="text-xs mt-0.5 opacity-60" style={{ color: PAPER }}>{et.tag}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="max-w-xl mx-auto space-y-4">
            <h2 className="text-2xl mb-1 text-center" style={{ fontFamily: "'Fraunces', serif", color: PAPER }}>Les détails</h2>
            <p className="text-center text-sm mb-6 opacity-60" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>Ce que vos invités doivent savoir</p>
            <Field label="Titre de l'invitation *" value={form.title} onChange={(v) => set("title", v)} placeholder="Le mariage de Léa & Nour" />
            <Field label="Organisateur(s) / hôtes" value={form.hosts} onChange={(v) => set("hosts", v)} placeholder="Famille Dupont" />
            <div className="grid grid-cols-2 gap-4">
              <Field label="Date" type="date" value={form.date} onChange={(v) => set("date", v)} />
              <Field label="Heure" type="time" value={form.time} onChange={(v) => set("time", v)} />
            </div>
            <Field label="Lieu" value={form.location} onChange={(v) => set("location", v)} placeholder="Domaine des Roses, Lyon" />
            <FieldArea label="Message" value={form.message} onChange={(v) => set("message", v)} placeholder="Un petit mot pour vos invités..." />
            <div className="grid grid-cols-2 gap-4">
              <Field label="Tenue souhaitée" value={form.dressCode} onChange={(v) => set("dressCode", v)} placeholder="Élégant" />
              <Field label="RSVP avant le" type="date" value={form.rsvpDeadline} onChange={(v) => set("rsvpDeadline", v)} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Lien itinéraire (optionnel)" value={form.mapLink} onChange={(v) => set("mapLink", v)} placeholder="https://maps.google.com/..." />
              <Field label="Lien cagnotte (optionnel)" value={form.giftLink} onChange={(v) => set("giftLink", v)} placeholder="https://cagnotte.fr/..." />
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-2xl mb-1 text-center" style={{ fontFamily: "'Fraunces', serif", color: PAPER }}>Choisissez un thème</h2>
            <p className="text-center text-sm mb-8 opacity-60" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>L'habillage visuel de votre carte</p>
            <div className="grid sm:grid-cols-2 gap-5 max-w-xl mx-auto">
              {(THEMES[form.type] || []).map((t) => {
                const active = form.themeKey === t.key;
                return (
                  <button
                    key={t.key}
                    onClick={() => set("themeKey", t.key)}
                    className="p-5 rounded-xl text-left transition-all"
                    style={{ backgroundColor: t.bg, border: `2px solid ${active ? t.accent : "transparent"}` }}
                  >
                    <div className="flex gap-2 mb-3">
                      <span className="w-6 h-6 rounded-full" style={{ backgroundColor: t.accent }} />
                      <span className="w-6 h-6 rounded-full" style={{ backgroundColor: t.accent2 }} />
                    </div>
                    <p className="text-sm font-medium" style={{ color: t.text, fontFamily: "'Fraunces', serif" }}>{t.name}</p>
                    {active && <p className="text-xs mt-1" style={{ color: t.accent2 }}>Sélectionné</p>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-2xl mb-1 text-center" style={{ fontFamily: "'Fraunces', serif", color: PAPER }}>Aperçu</h2>
            <p className="text-center text-sm mb-8 opacity-60" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>Voici ce que verront vos invités</p>
            <InvitationCard invite={form} />
            {error && <p className="text-center text-xs mt-4" style={{ color: "#C97B7B" }}>{error}</p>}
            <div className="flex justify-center mt-8">
              <button
                onClick={handleSeal}
                disabled={saving}
                className="flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-60"
                style={{ backgroundColor: GOLD, color: INK }}
              >
                {saving ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
                {saving ? "Envoi en cours..." : "Sceller et générer le lien"}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center max-w-xl mx-auto mt-10">
        <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className="flex items-center gap-1 px-4 py-2 text-sm rounded-lg disabled:opacity-30 transition-colors" style={{ color: PAPER }}>
          <ChevronLeft size={16} /> Précédent
        </button>
        <button
          onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
          disabled={!canNext() || step === STEPS.length - 1}
          className="flex items-center gap-1 px-4 py-2 text-sm rounded-lg font-medium disabled:opacity-30 transition-colors"
          style={{ backgroundColor: canNext() ? INK_SOFT : "transparent", color: PAPER, border: `1px solid ${INK_LINE}` }}
        >
          Suivant <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
