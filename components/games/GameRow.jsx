import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

/** Compact horizontal game item used in the cart and wishlist. */
export default function GameRow({ game, children }) {
  return (
    <div className="card flex items-center gap-4 p-3">
      <Link href={`/games/${game.id}`} className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-ink-800 sm:h-20 sm:w-32">
        <Image src={game.imageUrl} alt="" fill sizes="128px" className="object-cover" />
      </Link>
      <div className="min-w-0 flex-1">
        <p className="eyebrow">{game.category}</p>
        <Link href={`/games/${game.id}`} className="heading block truncate text-2xl hover:text-sunset">{game.title}</Link>
        <p className={`text-sm font-bold ${game.price === 0 ? "text-mint" : "text-white/70"}`}>{formatPrice(game.price)}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2">{children}</div>
    </div>
  );
}
