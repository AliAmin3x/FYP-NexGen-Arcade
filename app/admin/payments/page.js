"use client";
import { useState } from "react";
import { toast } from "react-toastify";
import { FiCheck, FiCreditCard, FiX } from "react-icons/fi";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import Alert from "@/components/ui/Alert";
import OrdersTable from "@/components/OrdersTable";
import { api } from "@/lib/client-api";
import { ORDER_STATUS } from "@/lib/constants";
import { useFetch } from "@/lib/use-fetch";

export default function PaymentsPage() {
  const { data: orders, error, loading, setData } = useFetch("/api/admin/orders");
  const [busy, setBusy] = useState(null);

  const review = async (order, status) => {
    setBusy(order.id);
    try {
      const updated = await api(`/api/admin/orders/${order.id}`, { method: "PATCH", body: { status } });
      setData((list) => list.map((o) => (o.id === order.id ? updated : o)));
      toast.success(status === ORDER_STATUS.PAID ? "Payment confirmed, game unlocked" : "Payment rejected");
    } catch (err) {
      toast.error(err.message);
    }
    setBusy(null);
  };

  const pending = orders?.filter((o) => o.status === ORDER_STATUS.PENDING_REVIEW) ?? [];

  return (
    <>
      <PageHeader title="Payments" description="Check EasyPaisa and JazzCash transaction IDs against your wallet, then confirm or reject them." />
      <Alert tone="error">{error?.message}</Alert>

      {loading && !orders ? <div className="skeleton h-64" /> : orders && (
        <div className="space-y-10">
          <section>
            <h2 className="heading mb-4 text-2xl">Waiting for review ({pending.length})</h2>
            {pending.length ? (
              <OrdersTable orders={pending} showBuyer actions={(o) => (
                <div className="flex justify-end gap-1">
                  <button disabled={busy === o.id} onClick={() => review(o, ORDER_STATUS.PAID)} className="btn btn-sm btn-primary"><FiCheck /> Confirm</button>
                  <button disabled={busy === o.id} onClick={() => review(o, ORDER_STATUS.REJECTED)} className="btn btn-sm btn-danger" aria-label="Reject"><FiX /></button>
                </div>
              )} />
            ) : (
              <EmptyState icon={FiCreditCard} title="Nothing to review" description="Wallet payments waiting for confirmation appear here." />
            )}
          </section>
          {orders.length > pending.length && (
            <section>
              <h2 className="heading mb-4 text-2xl">All orders</h2>
              <OrdersTable orders={orders.filter((o) => o.status !== ORDER_STATUS.PENDING_REVIEW)} showBuyer />
            </section>
          )}
        </div>
      )}
    </>
  );
}
