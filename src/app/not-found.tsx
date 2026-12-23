import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-24 text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-indigo-600">404 error</p>
      <h1 className="mt-3 text-4xl font-black">Product not found</h1>
      <p className="mt-4 text-slate-600">The product you are looking for does not exist.</p>
      <Link href="/products" className="mt-7 inline-block rounded-xl bg-indigo-700 px-5 py-3 font-bold text-white hover:bg-indigo-800">
        Browse products
      </Link>
    </main>
  );
}
