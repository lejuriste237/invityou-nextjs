"use client";
import { useEffect, useState } from "react";

function useCountdown(dateStr, timeStr) {
  const [left, setLeft] = useState(null);
  useEffect(() => {
    if (!dateStr) { setLeft(null); return; }
    const target = new Date(`${dateStr}T${timeStr || "00:00"}:00`).getTime();
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) { setLeft({ passed: true }); return; }
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      setLeft({ days, hours, minutes, passed: false });
    };
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, [dateStr, timeStr]);
  return left;
}

export default function Countdown({ dateStr, timeStr, accent, accent2, text }) {
  const left = useCountdown(dateStr, timeStr);
  if (!left) return null;
  if (left.passed) {
    return <p className="text-center text-xs mt-4 opacity-60" style={{ color: text, fontFamily: "'Inter', sans-serif" }}>L'événement a déjà eu lieu</p>;
  }
  const units = [["j", left.days], ["h", left.hours], ["min", left.minutes]];
  return (
    <div className="flex justify-center gap-3 mt-5">
      {units.map(([label, val]) => (
        <div key={label} className="text-center px-3 py-2 rounded-lg" style={{ backgroundColor: accent + "1A", minWidth: 52 }}>
          <div className="text-lg font-semibold leading-none" style={{ color: accent2, fontFamily: "'IBM Plex Mono', monospace" }}>{val}</div>
          <div className="text-[10px] mt-1 opacity-70" style={{ color: text }}>{label}</div>
        </div>
      ))}
    </div>
  );
}
