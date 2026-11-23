"use client";

export default function Error({ reset }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="heading text-5xl">Something went wrong</h1>
      <p className="mt-3 max-w-sm text-sm text-white/50">
        The page couldn’t load. If this keeps happening, check that the database is reachable.
      </p>
      <button onClick={reset} className="btn btn-primary mt-8">Try again</button>
    </div>
  );
}
