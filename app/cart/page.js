"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiCreditCard, FiShoppingBag, FiSmartphone, FiTrash2 } from "react-icons/fi";
import SiteShell from "@/components/layout/SiteShell";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import Alert from "@/components/ui/Alert";
import Field from "@/components/ui/Field";
import Spinner from "@/components/ui/Spinner";
import GameRow from "@/components/games/GameRow";
import { api } from "@/lib/client-api";
import { PAYMENT_METHODS } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { useFetch } from "@/lib/use-fetch";
import { useStore } from "@/lib/store-context";
import { WALLET_ACCOUNTS } from "@/lib/wallets";

const METHOD_ICONS = { card: FiCreditCard, easypaisa: FiSmartphone, jazzcash: FiSmartphone };

export default function CartPage() {
  const router = useRouter();
  const { data: items, error, loading, setData } = useFetch("/api/cart");
  const { removeFromCart, refresh } = useStore();
  const [method, setMethod] = useState("card");
  const [promo, setPromo] = useState(null);
  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [checkoutError, setCheckoutError] = useState("");
  const [busy, setBusy] = useState(false);

  const subtotal = items?.reduce((sum, { game }) => sum + game.price, 0) ?? 0;
  const total = items?.reduce((sum, { game }) => sum + Math.round(game.price * (1 - (promo?.discount || 0))), 0) ?? 0;
  const isWallet = method !== "card" && total > 0;

  const remove = async (game) => {
    if (await removeFromCart(game)) setData((list) => list.filter((i) => i.game.id !== game.id));
  };

  const applyPromo = async (e) => {
    e.preventDefault();
    setPromoError("");
    try {
      setPromo(await api(`/api/promo?code=${encodeURIComponent(promoInput)}`));
    } catch (err) {
      setPromo(null);
      setPromoError(err.message);
    }
  };

  const checkout = async (e) => {
    e.preventDefault();
    setBusy(true);
    setCheckoutError("");
    try {
      const res = await api("/api/checkout", {
        method: "POST",
        body: { method, promoCode: promo?.code, transactionId: isWallet ? transactionId : undefined },
      });
      if (res.url) {
        window.location.assign(res.url);
        return;
      }
      await refresh();
      router.push(res.redirect);
    } catch (err) {
      setCheckoutError(err.message);
      setBusy(false);
    }
  };

  return (
    <SiteShell>
      <PageHeader eyebrow="Checkout" title="Your cart" />
      <Alert tone="error">{error?.message}</Alert>

      {loading && !items ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-3">{[0, 1].map((i) => <div key={i} className="skeleton h-24" />)}</div>
          <div className="skeleton h-80" />
        </div>
      ) : items?.length === 0 ? (
        <EmptyState icon={FiShoppingBag} title="Your cart is empty" description="Games you add to your cart show up here."
          action={<Link href="/games" className="btn btn-primary">Browse games</Link>} />
      ) : items && (
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-3">
            {items.map(({ id, game }) => (
              <GameRow key={id} game={game}>
                <button onClick={() => remove(game)} className="btn-icon" aria-label={`Remove ${game.title}`}><FiTrash2 /></button>
              </GameRow>
            ))}
          </div>

          <form onSubmit={checkout} className="card space-y-6 p-6 lg:sticky lg:top-24">
            <div>
              <p className="eyebrow mb-3">Payment method</p>
              <div className="space-y-2" role="radiogroup">
                {Object.entries(PAYMENT_METHODS).map(([key, m]) => {
                  const Icon = METHOD_ICONS[key];
                  return (
                    <button key={key} type="button" role="radio" aria-checked={method === key} onClick={() => setMethod(key)}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                        method === key ? "border-sunset bg-sunset/10" : "border-white/10 hover:border-white/25"}`}>
                      <Icon className={method === key ? "text-sunset" : "text-white/40"} />
                      <span>
                        <span className="block text-sm font-semibold">{m.label}</span>
                        <span className="block text-xs text-white/45">{m.description}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {isWallet && (
              <div className="space-y-3 rounded-xl bg-white/[0.04] p-4">
                <p className="text-sm text-white/70">
                  Send <strong className="text-white">{formatPrice(total)}</strong> to {PAYMENT_METHODS[method].label} account{" "}
                  <strong className="font-mono text-white">{WALLET_ACCOUNTS[method]}</strong>, then enter the transaction ID below.
                  Your games unlock once we confirm the payment.
                </p>
                <Field label="Transaction ID" htmlFor="txn">
                  <input id="txn" value={transactionId} onChange={(e) => setTransactionId(e.target.value)} required minLength={6} className="input font-mono" />
                </Field>
              </div>
            )}

            <div>
              <p className="eyebrow mb-3">Promo code</p>
              <div className="flex gap-2">
                <input value={promoInput} onChange={(e) => setPromoInput(e.target.value)} placeholder="Enter code" className="input uppercase" aria-label="Promo code" />
                <button type="button" onClick={applyPromo} disabled={!promoInput.trim()} className="btn btn-outline">Apply</button>
              </div>
              {promoError && <p className="mt-1.5 text-xs text-red-300">{promoError}</p>}
              {promo && <p className="mt-1.5 text-xs text-mint">{promo.code}: {Math.round(promo.discount * 100)}% off applied</p>}
            </div>

            <dl className="space-y-2 border-t border-white/5 pt-5 text-sm">
              <div className="flex justify-between text-white/60"><dt>Subtotal ({items.length})</dt><dd>{formatPrice(subtotal)}</dd></div>
              {promo && <div className="flex justify-between text-mint"><dt>Discount</dt><dd>−{formatPrice(subtotal - total)}</dd></div>}
              <div className="flex items-baseline justify-between pt-2">
                <dt className="font-semibold">Total</dt>
                <dd className="font-display text-4xl font-extrabold">{formatPrice(total)}</dd>
              </div>
            </dl>

            <Alert tone="error">{checkoutError}</Alert>
            <button type="submit" disabled={busy} className="btn btn-sunset btn-lg w-full">
              {busy && <Spinner />}
              {total === 0 ? "Get games" : method === "card" ? "Pay with card" : "Submit payment"}
            </button>
          </form>
        </div>
      )}
    </SiteShell>
  );
}
