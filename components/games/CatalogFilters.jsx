"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FiSearch } from "react-icons/fi";
import { CATEGORIES } from "@/lib/constants";

const SORTS = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
  { value: "title", label: "A–Z" },
];

const PRICES = [
  { value: null, label: "Any price" },
  { value: "1", label: "Free" },
  { value: "0", label: "Paid" },
];

export default function CatalogFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const hrefWith = (changes) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(changes)) {
      if (v === null || v === undefined || v === "") next.delete(k);
      else next.set(k, v);
    }
    const qs = next.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  };

  const onSearch = (e) => {
    e.preventDefault();
    router.push(hrefWith({ q: new FormData(e.currentTarget).get("q")?.toString().trim() }));
  };

  const category = params.get("category");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <form onSubmit={onSearch} className="relative min-w-60 flex-1" role="search">
          <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/35" />
          <input key={params.get("q")} name="q" defaultValue={params.get("q") || ""} placeholder="Search by title" className="input rounded-full pl-10" />
        </form>
        <div className="flex gap-1.5">
          {PRICES.map((p) => (
            <Link key={p.label} href={hrefWith({ free: p.value })} className={`chip ${params.get("free") === p.value ? "chip-active" : ""}`}>
              {p.label}
            </Link>
          ))}
        </div>
        <select aria-label="Sort" value={params.get("sort") || "newest"} onChange={(e) => router.push(hrefWith({ sort: e.target.value }))}
          className="input w-auto rounded-full py-2 text-xs font-semibold">
          {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>

      <div className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4">
        <Link href={hrefWith({ category: null })} className={`chip shrink-0 ${!category ? "chip-active" : ""}`}>All genres</Link>
        {CATEGORIES.map((c) => (
          <Link key={c} href={hrefWith({ category: c })} className={`chip shrink-0 ${category === c ? "chip-active" : ""}`}>{c}</Link>
        ))}
      </div>
    </div>
  );
}
