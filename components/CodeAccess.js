"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Eye } from "lucide-react";
import { INK_SOFT, INK_LINE, PAPER, GOLD } from "@/lib/theme";

export default function CodeAccess() {
  const [code, setCode] = useState("");
  const router = useRouter();

  const go = () => {
    if (!code.trim()) return;
    router.push(`/i/${code.trim().toUpperCase()}`);
  };

  return (
    <div className="max-w-sm mx-auto px-4 py-20 text-center">
      <KeyRound size={28} className="mx-auto mb-4" style={{ color: GOLD }} />
      <h2 className="text-2xl mb-2" style={{ fontFamily: "'Fraunces', serif", color: PAPER }}>Vous avez un code ?</h2>
      <p className="text-sm mb-6 opacity-60" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>Saisissez le code reçu pour ouvrir l'invitation.</p>
      <input
        value={code}
        onChange={(e) => setCode(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && go()}
        placeholder="EX : A1B2-C3D4"
        className="w-full px-4 py-3 rounded-lg text-center tracking-widest text-sm mb-4 focus:outline-none focus:ring-2 uppercase"
        style={{ backgroundColor: INK_SOFT, border: `1px solid ${INK_LINE}`, color: PAPER, fontFamily: "'IBM Plex Mono', monospace" }}
      />
      <button
        onClick={go}
        disabled={!code.trim()}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium disabled:opacity-50 transition-colors"
        style={{ backgroundColor: GOLD, color: "#211A26" }}
      >
        <Eye size={16} /> Ouvrir l'invitation
      </button>
      <p className="text-xs mt-4 opacity-50" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>
        Astuce : le lien complet reçu (invityou.vercel.app/i/CODE) fonctionne aussi directement dans le navigateur.
      </p>
    </div>
  );
}
