export const INK = "#211A26";
export const INK_SOFT = "#2C2333";
export const INK_LINE = "#3C3244";
export const PAPER = "#F6F2E8";
export const GOLD = "#C6A15B";

export const EVENT_TYPES = [
  { key: "mariage", label: "Mariage", tag: "Union & cérémonie", eyebrow: "VOUS ÊTES INVITÉ(E) AU MARIAGE DE" },
  { key: "anniversaire", label: "Anniversaire", tag: "Fête & célébration", eyebrow: "C'EST LA FÊTE POUR" },
  { key: "rendezvous", label: "Date", tag: "Rendez-vous romantique", eyebrow: "UN RENDEZ-VOUS VOUS ATTEND" },
  { key: "autre", label: "Sur mesure", tag: "Pro, informel, libre", eyebrow: "VOUS ÊTES CONVIÉ(E)" },
];

export const THEMES = {
  mariage: [
    { key: "dore", name: "Doré Élégant", bg: "#FAF6EC", card: "#FFFFFF", accent: "#B08D57", accent2: "#7C5F34", text: "#2B2530", radius: "1.5rem", openStyle: "parchemin" },
    { key: "sauge", name: "Sauge Botanique", bg: "#F2F5EE", card: "#FFFFFF", accent: "#5C7A63", accent2: "#3B5641", text: "#20281F", radius: "1.5rem", openStyle: "enveloppe" },
  ],
  anniversaire: [
    { key: "confetti", name: "Confetti Pop", bg: "#FFF7EA", card: "#FFFFFF", accent: "#E85D75", accent2: "#2C8C99", text: "#28221D", radius: "1.25rem", openStyle: "confetti" },
    { key: "soleil", name: "Soleil d'Or", bg: "#FFF3D2", card: "#FFFFFF", accent: "#F0A93A", accent2: "#DE5A3A", text: "#3A2A12", radius: "1.25rem", openStyle: "confetti" },
  ],
  rendezvous: [
    { key: "nuit", name: "Nuit Romantique", bg: "#241823", card: "#2F1F2E", accent: "#D8A9C7", accent2: "#8B5A83", text: "#F6EDF3", radius: "0.75rem", openStyle: "rideau" },
    { key: "blush", name: "Blush Doux", bg: "#FBEEF0", card: "#FFFFFF", accent: "#B4657A", accent2: "#823C4E", text: "#3A2228", radius: "0.75rem", openStyle: "enveloppe" },
  ],
  autre: [
    { key: "sobre", name: "Sobre & Net", bg: "#EEF1EF", card: "#FFFFFF", accent: "#3D5A54", accent2: "#264039", text: "#1F2A27", radius: "0.25rem", openStyle: "enveloppe" },
    { key: "ardoise", name: "Ardoise", bg: "#212A2F", card: "#293338", accent: "#7FA6A0", accent2: "#4C6B66", text: "#EAF0EE", radius: "0.25rem", openStyle: "parchemin" },
  ],
};

export const OPEN_STYLE_LABEL = {
  enveloppe: "Ouverture enveloppe",
  parchemin: "Ouverture parchemin",
  confetti: "Ouverture confettis",
  rideau: "Ouverture rideau de nuit",
};

export function genId() {
  const s = Math.random().toString(36).slice(2, 6).toUpperCase();
  const t = Date.now().toString(36).slice(-4).toUpperCase();
  return `${s}-${t}`;
}

export function fmtDate(dateStr) {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  } catch {
    return dateStr;
  }
}

export function themeFor(invite) {
  const list = THEMES[invite.type] || THEMES.autre;
  return list.find((t) => t.key === invite.themeKey) || list[0];
}
