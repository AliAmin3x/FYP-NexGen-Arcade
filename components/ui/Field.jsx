export default function Field({ label, hint, error, children, htmlFor }) {
  return (
    <div>
      {label && <label htmlFor={htmlFor} className="label">{label}</label>}
      {children}
      {error ? <p className="mt-1.5 text-xs text-red-300">{error}</p> : hint && <p className="mt-1.5 text-xs text-white/35">{hint}</p>}
    </div>
  );
}
