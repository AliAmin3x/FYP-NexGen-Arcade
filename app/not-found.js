import Link from "next/link";
import SiteShell from "@/components/layout/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <div className="flex flex-col items-center py-32 text-center">
        <p className="heading text-[10rem] text-gradient">404</p>
        <h1 className="heading text-4xl">Page not found</h1>
        <p className="mt-3 text-sm text-white/50">The page you’re looking for doesn’t exist or was removed.</p>
        <Link href="/" className="btn btn-primary mt-8">Back to the store</Link>
      </div>
    </SiteShell>
  );
}
