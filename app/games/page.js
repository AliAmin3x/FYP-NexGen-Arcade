import Link from "next/link";
import { FiSearch } from "react-icons/fi";
import SiteShell from "@/components/layout/SiteShell";
import PageHeader from "@/components/ui/PageHeader";
import EmptyState from "@/components/ui/EmptyState";
import GameGrid from "@/components/games/GameGrid";
import CatalogFilters from "@/components/games/CatalogFilters";
import { CATEGORIES } from "@/lib/constants";
import { getCatalog } from "@/lib/queries";

export const metadata = { title: "Browse games" };
export const dynamic = "force-dynamic";

function titleFor({ free, type, category, q }) {
  if (q) return `Results for “${q}”`;
  if (free === "1") return "Free games";
  if (type === "featured") return "Featured";
  if (category) return category;
  return "All games";
}

export default async function BrowsePage({ searchParams }) {
  const { q, category, free, type, sort } = searchParams;
  const games = await getCatalog({
    q: q?.trim(),
    category: CATEGORIES.includes(category) ? category : undefined,
    free: free === "1" ? true : free === "0" ? false : undefined,
    type: type === "featured" ? "featured" : undefined,
    sort,
  });

  return (
    <SiteShell>
      <PageHeader eyebrow="Store" title={titleFor(searchParams)}
        description={`${games.length} ${games.length === 1 ? "game" : "games"}`} />
      <div className="mb-8"><CatalogFilters /></div>
      {games.length ? (
        <GameGrid games={games} />
      ) : (
        <EmptyState icon={FiSearch} title="No games found" description="Try another search or clear the filters."
          action={<Link href="/games" className="btn btn-outline">Clear filters</Link>} />
      )}
    </SiteShell>
  );
}
