export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16" aria-live="polite" aria-busy="true">
      <div className="h-8 w-56 animate-pulse rounded bg-slate-200" />
      <p className="mt-4 text-slate-600">Loading CampusMart content...</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div key={item} className="h-72 animate-pulse rounded-2xl bg-slate-200" />
        ))}
      </div>
    </main>
  );
}
