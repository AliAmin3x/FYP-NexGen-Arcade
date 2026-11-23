import GameCard from "./GameCard";

export default function GameGrid({ games }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {games.map((game, i) => <GameCard key={game.id} game={game} priority={i < 5} />)}
    </div>
  );
}

export function GameGridSkeleton({ count = 10 }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {Array.from({ length: count }, (_, i) => <div key={i} className="skeleton aspect-[4/6]" />)}
    </div>
  );
}
