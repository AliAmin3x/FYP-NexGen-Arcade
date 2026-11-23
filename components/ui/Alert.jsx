const TONES = {
  error: "border-red-500/25 bg-red-500/10 text-red-200",
  success: "border-mint/25 bg-mint/10 text-mint",
  info: "border-white/10 bg-white/5 text-white/70",
};

export default function Alert({ tone = "info", children }) {
  if (!children) return null;
  return <div role="alert" className={`rounded-xl border px-4 py-3 text-sm ${TONES[tone]}`}>{children}</div>;
}
