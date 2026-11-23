const STYLES = {
  Approved: "bg-mint/10 text-mint border-mint/20",
  paid: "bg-mint/10 text-mint border-mint/20",
  Pending: "bg-amber-400/10 text-amber-300 border-amber-400/20",
  pending_review: "bg-amber-400/10 text-amber-300 border-amber-400/20",
  Rejected: "bg-red-500/10 text-red-300 border-red-500/20",
  rejected: "bg-red-500/10 text-red-300 border-red-500/20",
};

const LABELS = { paid: "Paid", pending_review: "Under review", rejected: "Rejected" };

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${STYLES[status] || "border-white/10 text-white/50"}`}>
      {LABELS[status] || status}
    </span>
  );
}
