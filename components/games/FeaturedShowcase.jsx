"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatPrice } from "@/lib/format";
import PurchaseButton from "./PurchaseButton";

/** Row of tall cards; the active one expands to show details. Collapsed cards show a vertical title. */
export default function FeaturedShowcase({ games }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex h-[440px] gap-3 max-md:h-auto max-md:flex-col">
      {games.map((game, i) => {
        const open = i === active;
        return (
          <div key={game.id} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
            className={`card group relative overflow-hidden transition-[flex-grow] duration-500 ease-out max-md:h-72 ${open ? "flex-[5]" : "flex-1"}`}>
            <Image src={game.imageUrl} alt="" fill sizes="(max-width: 768px) 100vw, 50vw"
              className={`object-cover transition duration-700 ${open ? "scale-100" : "scale-110 brightness-[0.45] saturate-50"}`} />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />

            <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-ink-950/50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur">
              {game.category}
            </span>

            {!open && (
              <h3 className="heading writing-vertical absolute bottom-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-4xl text-white/90 md:block">
                {game.title}
              </h3>
            )}

            <div className={`absolute inset-x-0 bottom-0 p-6 transition duration-500 ${open ? "opacity-100" : "opacity-0 max-md:opacity-100"}`}>
              <Link href={`/games/${game.id}`}>
                <h3 className="heading text-5xl sm:text-6xl">{game.title}</h3>
              </Link>
              <p className="mt-2 line-clamp-2 max-w-md text-sm text-white/60">{game.description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <span className="font-display text-3xl font-extrabold">{formatPrice(game.price)}</span>
                <div className="ml-auto flex gap-2">
                  <Link href={`/games/${game.id}`} className="btn btn-outline btn-sm">Details</Link>
                  <PurchaseButton game={game} size="btn-sm" />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
