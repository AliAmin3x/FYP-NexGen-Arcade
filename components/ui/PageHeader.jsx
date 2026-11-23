import Spark from "./Spark";

export default function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h1 className="heading text-4xl sm:text-5xl">
          {title}
          <Spark className="ml-1 -translate-y-5" />
        </h1>
        {description && <p className="mt-3 max-w-xl text-sm text-white/50">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}
