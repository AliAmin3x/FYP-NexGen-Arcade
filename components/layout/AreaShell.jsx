"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";

/** Layout for account / developer / admin sections: side navigation + content. */
export default function AreaShell({ title, items, children }) {
  const pathname = usePathname();
  const active = [...items].sort((a, b) => b.href.length - a.href.length).find((i) => pathname.startsWith(i.href));

  return (
    <>
      <Navbar />
      <div className="container-page grid gap-8 pt-8 lg:grid-cols-[220px_1fr]">
        <aside>
          <p className="eyebrow mb-3 px-3">{title}</p>
          <nav className="no-scrollbar flex gap-1 overflow-x-auto lg:flex-col">
            {items.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href}
                className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  active?.href === href ? "bg-white/[0.07] text-white" : "text-white/50 hover:bg-white/[0.04] hover:text-white"}`}>
                <Icon className={active?.href === href ? "text-sunset" : ""} /> {label}
              </Link>
            ))}
          </nav>
        </aside>
        <main className="min-w-0">{children}</main>
      </div>
      <Footer />
    </>
  );
}
