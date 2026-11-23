import { GameGridSkeleton } from "@/components/games/GameGrid";

export default function Loading() {
  return (
    <div className="container-page pt-24">
      <div className="skeleton mb-8 h-12 w-64" />
      <GameGridSkeleton />
    </div>
  );
}
