"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { themeFor, INK, PAPER } from "@/lib/theme";
import InvitationCard from "@/components/InvitationCard";
import OpeningReveal from "@/components/OpeningReveal";
import RsvpForm from "@/components/RsvpForm";

export default function GuestClient({ invite }) {
  const theme = themeFor(invite);
  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: INK }}>
      <div className="max-w-md mx-auto px-4 py-10">
        <Link href="/" className="flex items-center gap-1 text-xs mb-6 opacity-60 hover:opacity-100 transition-opacity" style={{ color: PAPER }}>
          <ArrowLeft size={14} /> INVITYOU
        </Link>
        <OpeningReveal theme={theme}>
          <InvitationCard invite={invite} />
        </OpeningReveal>
        <RsvpForm inviteId={invite.id} />
      </div>
    </div>
  );
}
