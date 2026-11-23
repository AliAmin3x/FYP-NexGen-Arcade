"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { FiAlertCircle, FiCheck } from "react-icons/fi";
import SiteShell from "@/components/layout/SiteShell";
import EmptyState from "@/components/ui/EmptyState";
import Spinner from "@/components/ui/Spinner";
import { api } from "@/lib/client-api";
import { useStore } from "@/lib/store-context";

function Confirmation() {
  const sessionId = useSearchParams().get("session_id");
  const { refresh } = useStore();
  const [state, setState] = useState(sessionId ? "checking" : "missing");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!sessionId) return;
    api("/api/checkout/confirm", { method: "POST", body: { sessionId } })
      .then(({ paid }) => {
        setState(paid ? "paid" : "unpaid");
        refresh();
      })
      .catch((err) => { setMessage(err.message); setState("error"); });
  }, [sessionId, refresh]);

  if (state === "checking") {
    return <div className="flex justify-center py-32 text-white/60"><Spinner className="h-8 w-8" /></div>;
  }
  if (state === "paid") {
    return (
      <EmptyState icon={FiCheck} title="Payment received" description="Your games are in your library and ready to play."
        action={<Link href="/library" className="btn btn-sunset">Open library</Link>} />
    );
  }
  return (
    <EmptyState icon={FiAlertCircle} title="Payment not completed"
      description={message || "We couldn't confirm this payment. If you were charged, it will appear in your orders shortly."}
      action={<Link href="/cart" className="btn btn-outline">Back to cart</Link>} />
  );
}

export default function CheckoutSuccessPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-xl pt-12">
        <Suspense><Confirmation /></Suspense>
      </div>
    </SiteShell>
  );
}
