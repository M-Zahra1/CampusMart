import Link from "next/link";
import { getProducts } from "@/lib/api";
import { ProductCard } from "@/components/product-card";

export default async function HomePage() {
  const products = await getProducts();
  const featured = products.slice(0, 3);

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-800 to-violet-700 px-7 py-12 text-white sm:px-12">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-indigo-200">
          Student marketplace
        </p>
        <h1 className="max-w-2xl text-4xl font-black leading-tight sm:text-5xl">
          Find what you need. Discover something great.
        </h1>
        <p className="mt-4 max-w-xl text-indigo-100">
          Explore a collection of products, compare details, and find your next favourite item.
        </p>
        <Link
          href="/products"
          className="mt-7 inline-block rounded-xl bg-white px-5 py-3 font-bold text-indigo-800 hover:bg-indigo-50"
        >
          Explore products →
        </Link>
      </section>

      <section className="mt-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-indigo-600">Explore</p>
            <h2 className="mt-1 text-2xl font-black">Featured products</h2>
          </div>
          <Link href="/products" className="text-sm font-bold text-indigo-700 hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </main>
  );
}
