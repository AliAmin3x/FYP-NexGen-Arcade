import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import SiteShell from "@/components/layout/SiteShell";
import GameGrid from "@/components/games/GameGrid";
import SectionHeading from "@/components/ui/SectionHeading";
import PurchasePanel from "@/components/games/PurchasePanel";
import { formatDate } from "@/lib/format";
import { getApprovedGame, getCatalog } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const game = await getApprovedGame(params.id);
  return { title: game?.title || "Game not found", description: game?.description };
}

export default async function GamePage({ params }) {
  const game = await getApprovedGame(params.id);
  if (!game) notFound();

  const related = (await getCatalog({ category: game.category, limit: 6 })).filter((g) => g.id !== game.id).slice(0, 5);
  const facts = [
    { label: "Genre", value: <Link href={`/games?category=${encodeURIComponent(game.category)}`} className="hover:text-sunset">{game.category}</Link> },
    { label: "Developer", value: game.developerName || "Independent" },
    { label: "Released on NexGen", value: formatDate(game.createdAt) },
  ];

  return (
    <SiteShell bleed>
      <section className="relative isolate overflow-hidden pb-10 pt-28">
        <Image src={game.imageUrl} alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-50 blur-sm" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink-950/70 via-ink-950/85 to-ink-950" />

        <div className="container-page">
          <Link href="/games" className="btn btn-ghost btn-sm -ml-3 mb-6"><FiArrowLeft /> Back to store</Link>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div>
              <div className="relative aspect-video overflow-hidden rounded-3xl border border-white/10">
                <Image src={game.imageUrl} alt={game.title} fill priority sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover" />
              </div>
              <h1 className="heading mt-8 text-6xl sm:text-7xl">{game.title}</h1>
              <p className="mt-5 max-w-2xl whitespace-pre-line text-white/70">{game.description}</p>
              <dl className="mt-8 grid gap-3 sm:grid-cols-3">
                {facts.map((f) => (
                  <div key={f.label} className="card p-4">
                    <dt className="eyebrow">{f.label}</dt>
                    <dd className="mt-1 text-sm font-semibold">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <PurchasePanel game={game} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <div className="container-page mt-12">
          <SectionHeading title={`More ${game.category}`} href={`/games?category=${encodeURIComponent(game.category)}`} />
          <GameGrid games={related} />
        </div>
      )}
    </SiteShell>
  );
}
