import Link from "next/link";
import StatusBadge from "./ui/StatusBadge";
import { PAYMENT_METHODS } from "@/lib/constants";
import { formatDate, formatPrice } from "@/lib/format";

const methodLabel = (m) => PAYMENT_METHODS[m]?.label || "Free";

/** Order list. Pass `actions(order)` to render per-row controls (used by the admin payments view). */
export default function OrdersTable({ orders, showBuyer = false, actions }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-white/5 text-[11px] uppercase tracking-wider text-white/40">
          <tr>
            <th className="px-5 py-3 font-semibold">Game</th>
            {showBuyer && <th className="px-5 py-3 font-semibold">Buyer</th>}
            <th className="px-5 py-3 font-semibold">Date</th>
            <th className="px-5 py-3 font-semibold">Method</th>
            <th className="px-5 py-3 font-semibold">Reference</th>
            <th className="px-5 py-3 text-right font-semibold">Amount</th>
            <th className="px-5 py-3 font-semibold">Status</th>
            {actions && <th className="px-5 py-3" />}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {orders.map((o) => (
            <tr key={o.id} className="hover:bg-white/[0.02]">
              <td className="px-5 py-3 font-semibold"><Link href={`/games/${o.game}`} className="hover:text-sunset">{o.title}</Link></td>
              {showBuyer && <td className="px-5 py-3 font-mono text-xs text-white/50">{o.uid}</td>}
              <td className="px-5 py-3 text-white/60">{formatDate(o.createdAt)}</td>
              <td className="px-5 py-3 text-white/60">{methodLabel(o.method)}</td>
              <td className="max-w-[160px] truncate px-5 py-3 font-mono text-xs text-white/40" title={o.reference}>{o.reference || "—"}</td>
              <td className="px-5 py-3 text-right font-semibold">{formatPrice(o.price)}</td>
              <td className="px-5 py-3"><StatusBadge status={o.status} /></td>
              {actions && <td className="px-5 py-3 text-right">{actions(o)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
