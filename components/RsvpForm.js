"use client";
import { useState } from "react";
import { Send, Check, Loader2 } from "lucide-react";
import { INK_SOFT, INK_LINE, PAPER, GOLD, INK } from "@/lib/theme";
import { Field, FieldArea } from "./Fields";

export default function RsvpForm({ inviteId }) {
  const [form, setForm] = useState({ name: "", response: "oui", guests: 1, message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    if (!form.name.trim()) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(`/api/invites/${inviteId}/rsvp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setDone(true);
    } catch {
      setError("Impossible d'envoyer la réponse pour le moment.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-8 p-5 rounded-xl" style={{ backgroundColor: INK_SOFT, border: `1px solid ${INK_LINE}` }}>
      {done ? (
        <div className="text-center py-4">
          <Check size={28} className="mx-auto mb-2" style={{ color: "#7FA6A0" }} />
          <p className="text-sm" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>Votre réponse a été envoyée. Merci !</p>
        </div>
      ) : (
        <div className="space-y-4">
          <h4 className="text-sm font-medium" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>Confirmer votre présence</h4>
          <Field label="Votre nom *" value={form.name} onChange={(v) => setForm((f) => ({ ...f, name: v }))} placeholder="Camille Martin" />
          <div className="grid grid-cols-3 gap-2">
            {[["oui", "Oui"], ["peutetre", "Peut-être"], ["non", "Non"]].map(([val, label]) => (
              <button
                key={val}
                onClick={() => setForm((f) => ({ ...f, response: val }))}
                className="py-2 rounded-lg text-xs font-medium transition-colors"
                style={{
                  backgroundColor: form.response === val ? GOLD : "transparent",
                  color: form.response === val ? INK : PAPER,
                  border: `1px solid ${form.response === val ? GOLD : INK_LINE}`,
                }}
              >
                {label}
              </button>
            ))}
          </div>
          {form.response === "oui" && (
            <label className="block">
              <span className="block text-xs mb-1.5 opacity-70" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>Nombre de personnes</span>
              <input
                type="number" min={1} max={10} value={form.guests}
                onChange={(e) => setForm((f) => ({ ...f, guests: Number(e.target.value) }))}
                className="w-24 px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2"
                style={{ backgroundColor: INK, border: `1px solid ${INK_LINE}`, color: PAPER }}
              />
            </label>
          )}
          <FieldArea label="Un mot pour vos hôtes (optionnel)" value={form.message} onChange={(v) => setForm((f) => ({ ...f, message: v }))} placeholder="Merci pour l'invitation !" />
          {error && <p className="text-xs" style={{ color: "#C97B7B" }}>{error}</p>}
          <button
            onClick={submit}
            disabled={submitting || !form.name.trim()}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium disabled:opacity-50 transition-colors"
            style={{ backgroundColor: GOLD, color: INK }}
          >
            {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
            Envoyer ma réponse
          </button>
        </div>
      )}
    </div>
  );
}
