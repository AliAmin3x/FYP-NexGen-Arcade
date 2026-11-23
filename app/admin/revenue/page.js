"use client";
import { useMemo, useState } from "react";
import { FiDownload } from "react-icons/fi";
import PageHeader from "@/components/ui/PageHeader";
import Alert from "@/components/ui/Alert";
import StatCard from "@/components/StatCard";
import { ORDER_STATUS, PLATFORM_FEE } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { useFetch } from "@/lib/use-fetch";

function summarise(orders) {
  const paid = orders.filter((o) => o.status === ORDER_STATUS.PAID && o.price > 0);
  const byGame = new Map();
  for (const o of paid) {
    const row = byGame.get(o.game) || { game: o.game, title: o.title, sales: 0, gross: 0 };
    row.sales += 1;
    row.gross += o.price;
    byGame.set(o.game, row);
  }
  const gross = paid.reduce((s, o) => s + o.price, 0);
  return {
    gross,
    fee: Math.round(gross * PLATFORM_FEE),
    sales: paid.length,
    rows: [...byGame.values()].sort((a, b) => b.gross - a.gross),
  };
}

export default function RevenuePage() {
  const { data: orders, error, loading } = useFetch("/api/admin/orders");
  const [exporting, setExporting] = useState(false);
  const stats = useMemo(() => summarise(orders || []), [orders]);

  const exportPdf = async () => {
    setExporting(true);
    const { default: jsPDF } = await import("jspdf");
    const { default: autoTable } = await import("jspdf-autotable");
    const doc = new jsPDF();
    const rs = (n) => `Rs ${Math.round(n).toLocaleString("en-PK")}`;
    doc.setFontSize(16);
    doc.text("NexGen Arcade: revenue report", 14, 18);
    doc.setFontSize(10);
    doc.text(`Generated ${new Date().toLocaleString("en-PK")}`, 14, 25);
    doc.text(`Gross sales ${rs(stats.gross)}  |  Platform share ${rs(stats.fee)}  |  ${stats.sales} paid orders`, 14, 32);
    autoTable(doc, {
      startY: 38,
      head: [["Game", "Copies sold", "Gross", "Platform share", "Developer share"]],
      body: stats.rows.map((r) => [r.title, r.sales, rs(r.gross), rs(r.gross * PLATFORM_FEE), rs(r.gross * (1 - PLATFORM_FEE))]),
      headStyles: { fillColor: [236, 68, 100] },
    });
    doc.save("nexgen-revenue.pdf");
    setExporting(false);
  };

  return (
    <>
      <PageHeader title="Revenue" description={`Paid orders only. The platform keeps ${Math.round(PLATFORM_FEE * 100)}% of each sale.`}
        actions={<button onClick={exportPdf} disabled={!stats.rows.length || exporting} className="btn btn-outline"><FiDownload /> Export PDF</button>} />
      <Alert tone="error">{error?.message}</Alert>

      <div className="mb-8 grid gap-3 sm:grid-cols-3">
        <StatCard label="Gross sales" value={loading ? "—" : formatPrice(stats.gross)} />
        <StatCard accent label="Platform share" value={loading ? "—" : formatPrice(stats.fee)} />
        <StatCard label="Paid orders" value={loading ? "—" : stats.sales} />
      </div>

      {loading && !orders ? <div className="skeleton h-64" /> : error ? null : stats.rows.length === 0 ? (
        <Alert>No paid sales yet.</Alert>
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-white/5 text-[11px] uppercase tracking-wider text-white/40">
              <tr>
                <th className="px-5 py-3 font-semibold">Game</th>
                <th className="px-5 py-3 text-right font-semibold">Sold</th>
                <th className="px-5 py-3 text-right font-semibold">Gross</th>
                <th className="px-5 py-3 font-semibold">Share of sales</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {stats.rows.map((r) => {
                const share = stats.gross ? (r.gross / stats.gross) * 100 : 0;
                return (
                  <tr key={r.game}>
                    <td className="px-5 py-3 font-semibold">{r.title}</td>
                    <td className="px-5 py-3 text-right">{r.sales}</td>
                    <td className="px-5 py-3 text-right">{formatPrice(r.gross)}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-1.5 w-32 overflow-hidden rounded-full bg-white/10">
                          <div className="h-full rounded-full bg-sunset" style={{ width: `${share}%` }} />
                        </div>
                        <span className="text-xs text-white/50">{share.toFixed(1)}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
