import Link from "next/link";
import { KeyRound } from "lucide-react";
import { INK, PAPER, GOLD } from "@/lib/theme";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center text-center px-4" style={{ backgroundColor: INK }}>
      <div>
        <KeyRound size={28} className="mx-auto mb-4" style={{ color: GOLD }} />
        <h1 className="text-2xl mb-2" style={{ fontFamily: "'Fraunces', serif", color: PAPER }}>Invitation introuvable</h1>
        <p className="text-sm mb-6 opacity-60" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>Ce lien ou ce code ne correspond à aucune invitation.</p>
        <Link href="/" className="text-sm underline" style={{ color: GOLD }}>Retour à l'accueil</Link>
      </div>
    </div>
  );
}
