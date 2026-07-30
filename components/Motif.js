export default function Motif({ type, accent, accent2 }) {
  if (type === "mariage") {
    return (
      <svg width="64" height="40" viewBox="0 0 64 40" fill="none">
        <circle cx="24" cy="20" r="14" stroke={accent} strokeWidth="2" />
        <circle cx="40" cy="20" r="14" stroke={accent2} strokeWidth="2" />
      </svg>
    );
  }
  if (type === "anniversaire") {
    return (
      <svg width="64" height="40" viewBox="0 0 64 40" fill="none">
        <circle cx="10" cy="10" r="3" fill={accent} />
        <circle cx="24" cy="4" r="2" fill={accent2} />
        <circle cx="38" cy="12" r="2.5" fill={accent} />
        <circle cx="52" cy="6" r="3" fill={accent2} />
        <path d="M28 34c0-8 8-8 8-16" stroke={accent} strokeWidth="2" fill="none" />
        <rect x="24" y="30" width="8" height="8" rx="1" fill={accent2} />
      </svg>
    );
  }
  if (type === "rendezvous") {
    return (
      <svg width="64" height="40" viewBox="0 0 64 40" fill="none">
        <path d="M30 6a14 14 0 1 0 0 28 11 11 0 0 1 0-28Z" fill={accent} />
        <circle cx="50" cy="10" r="1.5" fill={accent2} />
        <circle cx="55" cy="18" r="1" fill={accent2} />
        <circle cx="48" cy="22" r="1.2" fill={accent2} />
      </svg>
    );
  }
  return (
    <svg width="64" height="40" viewBox="0 0 64 40" fill="none">
      <circle cx="14" cy="20" r="2" fill={accent} />
      <circle cx="26" cy="20" r="2" fill={accent} />
      <circle cx="38" cy="20" r="2" fill={accent2} />
      <circle cx="50" cy="20" r="2" fill={accent2} />
    </svg>
  );
}
