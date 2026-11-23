import Image from "next/image";
import Link from "next/link";
import { PLATFORM_FEE } from "@/lib/constants";

export default function DeveloperBanner() {
  return (
    <section className="card relative isolate overflow-hidden">
      <Image src="/img7.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-850 via-ink-850/90 to-ink-850/20" />
      <div className="grid items-center gap-6 p-8 sm:p-12 md:grid-cols-2">
        <h2 className="heading text-5xl sm:text-6xl">Made a game?<br />Sell it here.</h2>
        <div>
          <p className="text-sm text-white/60">
            Create a developer account, upload your game and it goes live once an admin approves it.
            You keep {Math.round((1 - PLATFORM_FEE) * 100)}% of every sale.
          </p>
          <Link href="/signup?type=developer" className="btn btn-primary mt-6">Become a developer</Link>
        </div>
      </div>
    </section>
  );
}
