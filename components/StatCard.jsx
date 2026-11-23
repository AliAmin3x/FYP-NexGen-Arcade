export default function StatCard({ label, value, hint, accent = false }) {
  return (
    <div className={`card p-5 ${accent ? "border-sunset/30 bg-gradient-to-br from-sunset/15 to-transparent" : ""}`}>
      <p className="eyebrow">{label}</p>
      <p className="mt-2 font-display text-4xl font-extrabold leading-none">{value}</p>
      {hint && <p className="mt-2 text-xs text-white/40">{hint}</p>}
    </div>
  );
}
