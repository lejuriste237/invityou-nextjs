"use client";
import { INK_SOFT, INK_LINE, PAPER, GOLD } from "@/lib/theme";

export function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <label className="block">
      <span className="block text-xs mb-1.5 opacity-70" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3.5 py-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 transition-colors"
        style={{ backgroundColor: INK_SOFT, border: `1px solid ${INK_LINE}`, color: PAPER, "--tw-ring-color": GOLD }}
      />
    </label>
  );
}

export function FieldArea({ label, value, onChange, placeholder }) {
  return (
    <label className="block">
      <span className="block text-xs mb-1.5 opacity-70" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="w-full px-3.5 py-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 transition-colors resize-none"
        style={{ backgroundColor: INK_SOFT, border: `1px solid ${INK_LINE}`, color: PAPER, "--tw-ring-color": GOLD }}
      />
    </label>
  );
}
