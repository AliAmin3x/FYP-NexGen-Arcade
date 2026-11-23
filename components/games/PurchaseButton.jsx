"use client";
import Link from "next/link";
import { useState } from "react";
import { FiCheck, FiShoppingBag } from "react-icons/fi";
import { useStore } from "@/lib/store-context";
import Spinner from "../ui/Spinner";

/** The main buy/claim button for a game, aware of owned and in-cart state. */
export default function PurchaseButton({ game, size = "", block = false }) {
  const { cart, owned, addToCart, claim } = useStore();
  const [busy, setBusy] = useState(false);
  const cls = `btn ${size} ${block ? "w-full" : ""}`;

  if (owned.has(game.id)) {
    return <Link href="/library" className={`${cls} btn-outline`}><FiCheck /> In your library</Link>;
  }
  if (cart.has(game.id)) {
    return <Link href="/cart" className={`${cls} btn-outline`}><FiShoppingBag /> View cart</Link>;
  }

  const isFree = game.price === 0;
  const onClick = async () => {
    setBusy(true);
    await (isFree ? claim(game) : addToCart(game));
    setBusy(false);
  };

  return (
    <button onClick={onClick} disabled={busy} className={`${cls} btn-sunset`}>
      {busy && <Spinner />} {isFree ? "Get for free" : "Add to cart"}
    </button>
  );
}
