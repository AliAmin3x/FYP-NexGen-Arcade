"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "react-toastify";
import { FiCheck, FiInbox, FiStar, FiTrash2, FiX } from "react-icons/fi";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import StatusBadge from "@/components/ui/StatusBadge";
import Alert from "@/components/ui/Alert";
import { api } from "@/lib/client-api";
import { GAME_STATUSES } from "@/lib/constants";
import { formatDate, formatPrice } from "@/lib/format";
import { useFetch } from "@/lib/use-fetch";

export default function GameReviewPage() {
  const { data: games, error, loading, setData } = useFetch("/api/games?status=all");
  const [tab, setTab] = useState("Pending");
  const [busy, setBusy] = useState(null);

  const update = async (game, changes, message) => {
    setBusy(game.id);
    try {
      const updated = await api(`/api/games/${game.id}`, { method: "PATCH", body: changes });
      setData((list) => list.map((g) => (g.id === game.id ? updated : g)));
      toast.success(message);
    } catch (err) {
      toast.error(err.message);
    }
    setBusy(null);
  };

  const remove = async (game) => {
    if (!window.confirm(`Delete “${game.title}” permanently?`)) return;
    try {
      await api(`/api/games/${game.id}`, { method: "DELETE" });
      setData((list) => list.filter((g) => g.id !== game.id));
      toast.success("Game deleted");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const visible = games?.filter((g) => g.status === tab) ?? [];

  return (
    <>
      <PageHeader title="Game review" description="Approve developer submissions before they go live." />

      <div className="mb-6 flex gap-1.5">
        {GAME_STATUSES.map((s) => (
          <button key={s} onClick={() => setTab(s)} className={`chip ${tab === s ? "chip-active" : ""}`}>
            {s} <span className="ml-1.5 opacity-60">{games?.filter((g) => g.status === s).length ?? 0}</span>
          </button>
        ))}
      </div>
      <Alert tone="error">{error?.message}</Alert>

      {loading && !games ? (
        <div className="space-y-3">{[0, 1, 2].map((i) => <div key={i} className="skeleton h-36" />)}</div>
      ) : error ? null : visible.length === 0 ? (
        <EmptyState icon={FiInbox} title={tab === "Pending" ? "Queue is clear" : `No ${tab.toLowerCase()} games`}
          description={tab === "Pending" ? "New submissions from developers will appear here." : undefined} />
      ) : (
        <div className="space-y-3">
          {visible.map((game) => (
            <article key={game.id} className="card flex flex-col overflow-hidden sm:flex-row">
              <div className="relative aspect-video shrink-0 bg-ink-800 sm:aspect-auto sm:w-56">
                <Image src={game.imageUrl} alt="" fill sizes="224px" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h2 className="heading text-2xl">{game.title}</h2>
                    <p className="text-xs text-white/45">
                      {game.category} · {formatPrice(game.price)} · by {game.developerName || game.uid} · submitted {formatDate(game.createdAt)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {game.type === "featured" && <span className="text-[10px] font-bold uppercase tracking-wider text-sunset-orange">Featured</span>}
                    <StatusBadge status={game.status} />
                  </div>
                </div>
                <p className="line-clamp-2 text-sm text-white/60">{game.description}</p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {game.status !== "Approved" && (
                    <button disabled={busy === game.id} onClick={() => update(game, { status: "Approved" }, "Approved and live")} className="btn btn-sm btn-primary">
                      <FiCheck /> Approve
                    </button>
                  )}
                  {game.status !== "Rejected" && (
                    <button disabled={busy === game.id} onClick={() => update(game, { status: "Rejected" }, "Rejected")} className="btn btn-sm btn-danger">
                      <FiX /> {game.status === "Approved" ? "Unpublish" : "Reject"}
                    </button>
                  )}
                  <button disabled={busy === game.id}
                    onClick={() => update(game, { type: game.type === "featured" ? "recommended" : "featured" }, game.type === "featured" ? "Removed from featured" : "Featured on the home page")}
                    className="btn btn-sm btn-outline">
                    <FiStar /> {game.type === "featured" ? "Unfeature" : "Feature"}
                  </button>
                  {game.status === "Approved" && <Link href={`/games/${game.id}`} className="btn btn-sm btn-ghost">View in store</Link>}
                  <button onClick={() => remove(game)} className="btn-icon ml-auto hover:text-red-300" aria-label="Delete"><FiTrash2 /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
