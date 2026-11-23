"use client";
import Image from "next/image";
import Link from "next/link";
import { FiCheck, FiHeart, FiPlus, FiShoppingBag } from "react-icons/fi";
import { useStore } from "@/lib/store-context";
import { formatPrice } from "@/lib/format";

export default function GameCard({ game, priority = false }) {
  const { cart, wishlist, owned, addToCart, toggleWishlist, claim } = useStore();
  const isFree = game.price === 0;
  const inCart = cart.has(game.id);
  const isOwned = owned.has(game.id);
  const saved = wishlist.has(game.id);

  let action;
  if (isOwned) {
    action = <span className="btn btn-sm btn-outline pointer-events-none"><FiCheck /> Owned</span>;
  } else if (inCart) {
    action = <Link href="/cart" className="btn btn-sm btn-outline"><FiShoppingBag /> In cart</Link>;
  } else {
    action = (
      <button onClick={() => (isFree ? claim(game) : addToCart(game))} className="btn btn-sm btn-primary" aria-label={isFree ? `Get ${game.title}` : `Add ${game.title} to cart`}>
        <FiPlus /> {isFree ? "Get" : "Cart"}
      </button>
    );
  }

  return (
    <article className="group card relative flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-white/20">
      <Link href={`/games/${game.id}`} className="relative block aspect-[4/5] overflow-hidden bg-ink-800">
        <Image src={game.imageUrl} alt="" fill priority={priority} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-850 via-ink-850/10 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-ink-950/60 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur">
          {game.category}
        </span>
      </Link>

      <button onClick={() => toggleWishlist(game)} aria-label={saved ? "Remove from wishlist" : "Save to wishlist"} aria-pressed={saved}
        className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur transition ${
          saved ? "border-sunset/50 bg-sunset text-white" : "border-white/15 bg-ink-950/60 text-white/70 hover:text-white"}`}>
        <FiHeart className={saved ? "fill-current" : ""} />
      </button>

      <div className="-mt-10 flex flex-1 flex-col gap-3 p-4 pt-0">
        <Link href={`/games/${game.id}`} className="relative">
          <h3 className="heading truncate text-2xl">{game.title}</h3>
        </Link>
        <div className="mt-auto flex items-center justify-between gap-2">
          <span className={`font-display text-xl font-extrabold ${isFree ? "text-mint" : ""}`}>{formatPrice(game.price)}</span>
          {action}
        </div>
      </div>
    </article>
  );
}
