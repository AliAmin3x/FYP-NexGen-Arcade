"use client";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { FiBookOpen, FiSearch } from "react-icons/fi";
import SiteShell from "@/components/layout/SiteShell";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import Alert from "@/components/ui/Alert";
import { useFetch } from "@/lib/use-fetch";
import { formatDate } from "@/lib/format";

export default function LibraryPage() {
  const { data, error, loading } = useFetch("/api/library");
  const purchased = useSearchParams().get("purchased");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (data || []).filter(({ game }) => !q || game.title.toLowerCase().includes(q));
  }, [data, query]);

  return (
    <SiteShell>
      <PageHeader eyebrow="Your games" title="Library"
        description={data ? `${data.length} ${data.length === 1 ? "game" : "games"}` : undefined}
        actions={data?.length > 0 && (
          <label className="relative">
            <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/35" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter library" className="input w-64 rounded-full pl-10" />
          </label>
        )} />

      <div className="mb-6 space-y-3">
        {purchased && <Alert tone="success">Done. Your new games are below.</Alert>}
        <Alert tone="error">{error?.message}</Alert>
      </div>

      {loading && !data ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{[0, 1, 2, 3].map((i) => <div key={i} className="skeleton aspect-video" />)}</div>
      ) : data?.length === 0 ? (
        <EmptyState icon={FiBookOpen} title="No games yet" description="Games you buy or claim for free show up here."
          action={<Link href="/games?free=1" className="btn btn-primary">Find a free game</Link>} />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map(({ id, game, acquiredAt }) => (
            <Link key={id} href={`/games/${game.id}`} className="card group overflow-hidden transition hover:border-white/20">
              <div className="relative aspect-video overflow-hidden">
                <Image src={game.imageUrl} alt="" fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-4">
                <h3 className="heading truncate text-2xl">{game.title}</h3>
                <p className="text-xs text-white/40">Added {formatDate(acquiredAt)}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </SiteShell>
  );
}
