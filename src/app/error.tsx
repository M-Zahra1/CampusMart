"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto max-w-3xl px-5 py-20 text-center">
      <h1 className="text-3xl font-black">Something went wrong</h1>
      <p className="mt-3 text-slate-600">{error.message || "We could not load the content."}</p>
      <button
        onClick={() => reset()}
        className="mt-6 rounded-xl bg-indigo-700 px-5 py-3 font-bold text-white hover:bg-indigo-800"
      >
        Try again
      </button>
    </main>
  );
}
