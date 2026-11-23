"use client";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { FiEdit2, FiPlus, FiTrash2, FiUploadCloud } from "react-icons/fi";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import StatusBadge from "@/components/ui/StatusBadge";
import Alert from "@/components/ui/Alert";
import StatCard from "@/components/StatCard";
import { api } from "@/lib/client-api";
import { PLATFORM_FEE } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { useFetch } from "@/lib/use-fetch";

export default function DashboardPage() {
  const { data: games, error, loading, setData } = useFetch("/api/games?scope=mine");
  const { data: sales } = useFetch("/api/developer/sales");
  const saved = useSearchParams().get("saved");

  const count = (status) => games?.filter((g) => g.status === status).length ?? 0;

  const remove = async (game) => {
    if (!window.confirm(`Delete “${game.title}”? This can't be undone.`)) return;
    try {
      await api(`/api/games/${game.id}`, { method: "DELETE" });
      setData((list) => list.filter((g) => g.id !== game.id));
      toast.success("Game deleted");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <>
      <PageHeader title="My games" description="Upload games, track review status and see your sales."
        actions={<Link href="/dashboard/games/new" className="btn btn-sunset"><FiPlus /> Upload game</Link>} />

      <div className="mb-8 grid grid-cols-2 gap-3 xl:grid-cols-4">
        <StatCard label="Live" value={count("Approved")} hint={`${games?.length ?? 0} uploaded in total`} />
        <StatCard label="In review" value={count("Pending")} hint={count("Rejected") ? `${count("Rejected")} rejected` : "Waiting for an admin"} />
        <StatCard label="Copies sold" value={sales?.sales ?? "—"} />
        <StatCard accent label="Your earnings" value={sales ? formatPrice(sales.earnings) : "—"}
          hint={`After the ${Math.round(PLATFORM_FEE * 100)}% platform fee`} />
      </div>

      <div className="mb-6 space-y-3">
        {saved && <Alert tone="success">Saved. The game is in the review queue and goes live once an admin approves it.</Alert>}
        <Alert tone="error">{error?.message}</Alert>
      </div>

      {loading && !games ? (
        <div className="space-y-3">{[0, 1, 2].map((i) => <div key={i} className="skeleton h-20" />)}</div>
      ) : games?.length === 0 ? (
        <EmptyState icon={FiUploadCloud} title="No games yet" description="Upload your first game. It goes live after an admin approves it."
          action={<Link href="/dashboard/games/new" className="btn btn-primary">Upload a game</Link>} />
      ) : games && (
        <div className="card divide-y divide-white/5">
          {games.map((game) => {
            const stats = sales?.byGame[game.id];
            return (
              <div key={game.id} className="flex flex-wrap items-center gap-4 p-4">
                <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-ink-800">
                  <Image src={game.imageUrl} alt="" fill sizes="96px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="heading truncate text-xl">{game.title}</p>
                  <p className="text-xs text-white/45">{game.category} · {formatPrice(game.price)} · {stats ? `${stats.sales} sold` : "No sales yet"}</p>
                </div>
                <StatusBadge status={game.status} />
                <div className="flex gap-1">
                  <Link href={`/dashboard/games/${game.id}/edit`} className="btn-icon" aria-label={`Edit ${game.title}`}><FiEdit2 /></Link>
                  <button onClick={() => remove(game)} className="btn-icon hover:text-red-300" aria-label={`Delete ${game.title}`}><FiTrash2 /></button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
