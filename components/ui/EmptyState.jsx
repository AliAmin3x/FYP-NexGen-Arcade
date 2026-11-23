export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="card flex flex-col items-center px-6 py-16 text-center">
      {Icon && (
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-2xl text-white/50">
          <Icon />
        </div>
      )}
      <h3 className="heading text-2xl">{title}</h3>
      {description && <p className="mt-2 max-w-sm text-sm text-white/50">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
