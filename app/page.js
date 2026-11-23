import Link from "next/link";
import { FiPackage } from "react-icons/fi";
import SiteShell from "@/components/layout/SiteShell";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import DeveloperBanner from "@/components/home/DeveloperBanner";
import FeaturedShowcase from "@/components/games/FeaturedShowcase";
import GameGrid from "@/components/games/GameGrid";
import SectionHeading from "@/components/ui/SectionHeading";
import EmptyState from "@/components/ui/EmptyState";
import { CATEGORIES } from "@/lib/constants";
import { getCatalog } from "@/lib/queries";

export default async function HomePage() {
  const games = await getCatalog();
  const featured = games.filter((g) => g.type === "featured").slice(0, 4);
  const free = games.filter((g) => g.price === 0).slice(0, 5);
  const latest = games.filter((g) => g.price > 0).slice(0, 5);

  return (
    <SiteShell bleed>
      <Hero game={featured[0] || games[0]} gameCount={games.length} />

      <div className="container-page space-y-24">
        {games.length === 0 && (
          <EmptyState icon={FiPackage} title="The store is empty"
            description="No games have been approved yet. Developers can upload games from their dashboard." />
        )}

        {featured.length > 0 && (
          <section>
            <SectionHeading title="Featured" description="Hand-picked by the NexGen team. Hover a card to open it." href="/games?type=featured" />
            <FeaturedShowcase games={featured} />
          </section>
        )}

        {latest.length > 0 && (
          <section>
            <SectionHeading title="New in store" description="The latest releases, newest first." href="/games" />
            <GameGrid games={latest} />
          </section>
        )}

        {free.length > 0 && (
          <section>
            <SectionHeading title="Free to play" description="Claim them straight into your library." href="/games?free=1" linkLabel="All free games" />
            <GameGrid games={free} />
          </section>
        )}

        <section>
          <SectionHeading title="Genres" />
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Link key={c} href={`/games?category=${encodeURIComponent(c)}`} className="chip px-5 py-2.5 text-xs">{c}</Link>
            ))}
          </div>
        </section>

        <HowItWorks />
        <DeveloperBanner />
      </div>
    </SiteShell>
  );
}

export const dynamic = "force-dynamic";
