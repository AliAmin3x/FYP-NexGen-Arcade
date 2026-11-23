import Image from "next/image";
import Link from "next/link";

const STEPS = [
  { title: "Pick a game", text: "Browse the catalogue, save favourites to your wishlist and add what you want to your cart." },
  { title: "Pay your way", text: "Checkout by card through Stripe, or send the amount by EasyPaisa or JazzCash with your transaction ID." },
  { title: "Play", text: "Paid and free games appear in your library. Wallet payments show up once an admin confirms them." },
];

export default function HowItWorks() {
  return (
    <section className="grid overflow-hidden rounded-3xl bg-haze text-ink-950 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <div className="relative min-h-64 p-8">
        <Image src="/img4.jpg" alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-bottom" />
        <div className="absolute inset-0 bg-gradient-to-b from-haze from-35% via-haze/70 to-transparent" />
        <div className="relative">
          <h2 className="heading text-5xl">How it<br />works</h2>
          <p className="mt-2 text-xs font-semibold text-ink-950/60">Three steps from store to library.</p>
        </div>
        <Link href="/games" className="btn btn-sm absolute bottom-8 left-8 bg-ink-950 text-white hover:bg-ink-800">Start browsing</Link>
      </div>
      <ol className="grid gap-8 p-8 sm:grid-cols-3">
        {STEPS.map((step, i) => (
          <li key={step.title} className={`border-t-2 pt-5 ${i === 0 ? "border-sunset" : "border-ink-950/10"}`}>
            <span className={`font-display text-7xl font-extrabold leading-none ${i === 0 ? "text-sunset" : "text-ink-950/15"}`}>
              0{i + 1}
            </span>
            <h3 className="heading mt-4 text-2xl">{step.title}</h3>
            <p className="mt-2 text-sm text-ink-950/60">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
