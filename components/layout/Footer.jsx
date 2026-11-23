import Link from "next/link";
import Logo from "./Logo";

const LINKS = [
  { href: "/games", label: "Browse" },
  { href: "/games?free=1", label: "Free games" },
  { href: "/library", label: "Library" },
  { href: "/signup?type=developer", label: "Publish a game" },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/5">
      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-[11px] font-bold uppercase tracking-wider text-white/45 hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="container-page pb-8 text-xs text-white/30">
        © {new Date().getFullYear()} NexGen Arcade · Final Year Project, University of Central Punjab
      </div>
    </footer>
  );
}
