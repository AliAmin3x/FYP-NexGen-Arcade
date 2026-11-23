"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiHeart, FiLogOut, FiMenu, FiSearch, FiShoppingBag, FiX } from "react-icons/fi";
import { useSession } from "@/lib/session-context";
import { useStore } from "@/lib/store-context";
import Logo from "./Logo";

const LINKS = [
  { href: "/", label: "Store" },
  { href: "/games", label: "Browse" },
  { href: "/games?free=1", label: "Free" },
  { href: "/library", label: "Library" },
];

const ROLE_LINKS = {
  developer: { href: "/dashboard", label: "Dashboard" },
  admin: { href: "/admin", label: "Admin" },
};

function isActive(pathname, freeOnly, href) {
  if (href === "/") return pathname === "/";
  if (href === "/games") return pathname.startsWith("/games") && !freeOnly;
  if (href === "/games?free=1") return pathname === "/games" && freeOnly;
  return pathname.startsWith(href);
}

function UserMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const items = [
    { href: "/account", label: "Account" },
    { href: "/account/orders", label: "Orders" },
    { href: "/wishlist", label: "Wishlist" },
    ROLE_LINKS[user.role],
  ].filter(Boolean);

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open}
        className="flex items-center gap-2 rounded-full border border-white/10 py-1 pl-1 pr-3 transition hover:border-white/30">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sunset text-xs font-extrabold">
          {user.username?.[0]?.toUpperCase() || "?"}
        </span>
        <span className="hidden max-w-[110px] truncate text-xs font-semibold sm:block">{user.username}</span>
      </button>

      {open && (
        <div className="card absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden p-1.5 shadow-2xl shadow-black/60">
          <div className="border-b border-white/5 px-3 pb-3 pt-2">
            <p className="truncate text-sm font-semibold">{user.username}</p>
            <p className="truncate text-xs text-white/40">{user.email}</p>
          </div>
          <div className="py-1">
            {items.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
          <button onClick={onLogout}
            className="flex w-full items-center gap-2 rounded-lg border-t border-white/5 px-3 py-2 text-left text-sm text-white/60 hover:bg-white/5 hover:text-white">
            <FiLogOut /> Sign out
          </button>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const freeOnly = useSearchParams().get("free") === "1";
  const router = useRouter();
  const { user, logout } = useSession();
  const { cart } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  const search = (e) => {
    e.preventDefault();
    const q = new FormData(e.currentTarget).get("q")?.toString().trim();
    router.push(q ? `/games?q=${encodeURIComponent(q)}` : "/games");
  };

  return (
    <header className={`sticky top-0 z-40 transition-colors ${scrolled || mobileOpen ? "border-b border-white/5 bg-ink-950/85 backdrop-blur-xl" : "bg-transparent"}`}>
      <div className="container-page flex h-16 items-center gap-6">
        <Logo />

        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-ink-950/40 p-1 md:flex">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href}
              className={`rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider transition ${
                isActive(pathname, freeOnly, link.href)
                  ? "bg-sunset text-white" : "text-white/55 hover:text-white"}`}>
              {link.label}
            </Link>
          ))}
        </nav>

        <form onSubmit={search} className="ml-auto hidden lg:block" role="search">
          <label className="flex w-60 items-center gap-2 rounded-full border border-white/10 bg-ink-950/40 px-3.5 py-1.5 text-white/40 focus-within:border-white/30">
            <FiSearch />
            <input name="q" placeholder="Search games" className="w-full bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none" />
          </label>
        </form>

        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          {user ? (
            <>
              <Link href="/wishlist" className="btn-icon" aria-label="Wishlist"><FiHeart /></Link>
              <Link href="/cart" className="btn-icon relative" aria-label="Cart">
                <FiShoppingBag />
                {cart.size > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-sunset px-1 text-[10px] font-bold">
                    {cart.size}
                  </span>
                )}
              </Link>
              <div className="ml-1"><UserMenu user={user} onLogout={logout} /></div>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">Sign in</Link>
              <Link href="/signup" className="btn btn-primary btn-sm hidden sm:inline-flex">Create account</Link>
            </>
          )}
          <button className="btn-icon md:hidden" onClick={() => setMobileOpen((o) => !o)} aria-label="Menu">
            {mobileOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="container-page space-y-3 pb-5 md:hidden">
          <form onSubmit={search} role="search">
            <input name="q" placeholder="Search games" className="input" />
          </form>
          <nav className="grid grid-cols-2 gap-2">
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="chip justify-center py-2.5">{link.label}</Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
