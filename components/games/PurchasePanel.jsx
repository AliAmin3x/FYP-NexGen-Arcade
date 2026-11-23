"use client";
import { FiHeart } from "react-icons/fi";
import { useStore } from "@/lib/store-context";
import { formatPrice } from "@/lib/format";
import PurchaseButton from "./PurchaseButton";

export default function PurchasePanel({ game }) {
  const { wishlist, toggleWishlist } = useStore();
  const saved = wishlist.has(game.id);

  return (
    <aside className="card h-fit space-y-4 p-6 lg:sticky lg:top-20">
      <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/60">
        {game.category}
      </span>
      <p className={`font-display text-5xl font-extrabold ${game.price === 0 ? "text-mint" : ""}`}>{formatPrice(game.price)}</p>
      <PurchaseButton game={game} size="btn-lg" block />
      <button onClick={() => toggleWishlist(game)} className="btn btn-outline btn-lg w-full" aria-pressed={saved}>
        <FiHeart className={saved ? "fill-sunset text-sunset" : ""} /> {saved ? "On your wishlist" : "Add to wishlist"}
      </button>
      <p className="border-t border-white/5 pt-4 text-xs text-white/40">
        {game.price === 0
          ? "Free games go straight to your library."
          : "Pay by card, EasyPaisa or JazzCash at checkout."}
      </p>
    </aside>
  );
}
