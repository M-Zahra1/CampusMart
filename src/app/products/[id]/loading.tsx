export default function ProductLoading() {
  return (
    <main className="mx-auto max-w-5xl animate-pulse px-5 py-12">
      <div className="h-5 w-32 rounded bg-slate-200" />
      <div className="mt-6 grid gap-8 rounded-3xl bg-white p-8 md:grid-cols-2">
        <div className="h-80 rounded-2xl bg-slate-200" />
        <div className="space-y-5">
          <div className="h-8 w-3/4 rounded bg-slate-200" />
          <div className="h-24 rounded bg-slate-200" />
          <div className="h-10 w-1/2 rounded bg-slate-200" />
        </div>
      </div>
    </main>
  );
}
