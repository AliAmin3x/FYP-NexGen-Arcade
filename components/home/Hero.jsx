import Image from "next/image";
import Link from "next/link";

export default function Hero({ game, gameCount }) {
  return (
    <section className="relative isolate flex min-h-[88vh] items-end overflow-hidden pb-16 pt-32">
      <Image src={game?.imageUrl || "/img1.jpg"} alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[center_30%]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/75 to-ink-950/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/60" />
      <div className="absolute -left-40 top-1/3 -z-10 h-96 w-96 rounded-full bg-sunset/25 blur-[120px]" />

      <div className="container-page">
        <div className="max-w-2xl">
          <p className="eyebrow mb-5 flex items-center gap-2 text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-mint" /> {gameCount} games in the store
          </p>
          <h1 className="heading text-[clamp(3.5rem,10vw,8rem)]">
            Play the <span className="text-gradient">next</span>
            <br /> level
          </h1>
          <p className="mt-6 max-w-md text-base text-white/65">
            Buy and claim PC games from independent studios. Pay by card, EasyPaisa or JazzCash, and everything
            you own lives in your library.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/games" className="btn btn-primary btn-lg">Browse the store</Link>
            <Link href="/games?free=1" className="btn btn-outline btn-lg">Free games</Link>
          </div>
        </div>

        {game && (
          <Link href={`/games/${game.id}`}
            className="mt-14 inline-flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-950/60 p-2 pr-5 backdrop-blur-md transition hover:border-white/30">
            <span className="relative h-14 w-20 overflow-hidden rounded-xl">
              <Image src={game.imageUrl} alt="" fill sizes="80px" className="object-cover" />
            </span>
            <span>
              <span className="eyebrow block">Featured</span>
              <span className="heading block text-2xl">{game.title}</span>
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
