import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import Spark from "./Spark";

export default function SectionHeading({ title, description, href, linkLabel = "View all", children }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-xl">
        <h2 className="heading text-4xl sm:text-5xl">
          {title}
          <Spark className="ml-1 -translate-y-5" />
        </h2>
        {description && <p className="mt-3 text-sm text-white/50">{description}</p>}
      </div>
      {children}
      {href && (
        <Link href={href} className="btn btn-outline btn-sm">
          {linkLabel} <FiArrowRight />
        </Link>
      )}
    </div>
  );
}
