"use client";
import { useState } from "react";
import { Mail } from "lucide-react";
import { INK, INK_SOFT, INK_LINE, PAPER, GOLD } from "@/lib/theme";
import Wizard from "@/components/Wizard";
import MyInvites from "@/components/MyInvites";
import CodeAccess from "@/components/CodeAccess";

export default function Home() {
  const [tab, setTab] = useState("atelier");
  const tabs = [
    { key: "atelier", label: "Atelier" },
    { key: "mes-invitations", label: "Mes invitations" },
    { key: "code", label: "J'ai un code" },
  ];

  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: INK }}>
      <header className="sticky top-0 z-10 backdrop-blur" style={{ backgroundColor: INK + "E6", borderBottom: `1px solid ${INK_LINE}` }}>
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ backgroundColor: GOLD }}>
              <Mail size={14} style={{ color: INK }} />
            </div>
            <span className="text-lg tracking-wide" style={{ fontFamily: "'Fraunces', serif", color: PAPER }}>INVITYOU</span>
          </div>
          <nav className="flex gap-1">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className="px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors"
                style={{
                  backgroundColor: tab === t.key ? INK_SOFT : "transparent",
                  color: tab === t.key ? GOLD : "#B8AEC2",
                  border: `1px solid ${tab === t.key ? GOLD : "transparent"}`,
                }}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {tab === "atelier" && <Wizard onCreated={() => {}} />}
        {tab === "mes-invitations" && <MyInvites />}
        {tab === "code" && <CodeAccess />}
      </main>

      <footer className="text-center py-8 text-xs opacity-40" style={{ color: PAPER, fontFamily: "'Inter', sans-serif" }}>
        INVITYOU · vos invitations, prêtes à être scellées
      </footer>
    </div>
  );
}
