import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <Image src="/logo.png" alt="" width={32} height={32} priority />
      <span className="flex items-center gap-2 border-l border-white/15 pl-2.5 leading-none">
        <span className="font-display text-lg font-extrabold uppercase tracking-wide">NexGen</span>
        <span className="hidden text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40 sm:inline">Arcade</span>
      </span>
    </Link>
  );
}
