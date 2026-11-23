"use client";
import Link from "next/link";
import { FiHeart, FiTrash2 } from "react-icons/fi";
import SiteShell from "@/components/layout/SiteShell";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import Alert from "@/components/ui/Alert";
import GameRow from "@/components/games/GameRow";
import PurchaseButton from "@/components/games/PurchaseButton";
import { useFetch } from "@/lib/use-fetch";
import { useStore } from "@/lib/store-context";

export default function WishlistPage() {
  const { data, error, loading, setData } = useFetch("/api/favorites");
  const { removeFromWishlist } = useStore();

  const remove = async (game) => {
    if (await removeFromWishlist(game)) setData((items) => items.filter((i) => i.game.id !== game.id));
  };

  return (
    <SiteShell>
      <PageHeader eyebrow="Saved" title="Wishlist" description={data ? `${data.length} saved` : undefined} />
      <Alert tone="error">{error?.message}</Alert>
      {loading && !data ? (
        <div className="space-y-3">{[0, 1, 2].map((i) => <div key={i} className="skeleton h-24" />)}</div>
      ) : data?.length ? (
        <div className="space-y-3">
          {data.map(({ id, game }) => (
            <GameRow key={id} game={game}>
              <PurchaseButton game={game} size="btn-sm" />
              <button onClick={() => remove(game)} className="btn-icon" aria-label="Remove from wishlist"><FiTrash2 /></button>
            </GameRow>
          ))}
        </div>
      ) : (
        data && <EmptyState icon={FiHeart} title="Nothing saved yet" description="Tap the heart on any game to keep it here."
          action={<Link href="/games" className="btn btn-primary">Browse games</Link>} />
      )}
    </SiteShell>
  );
}
