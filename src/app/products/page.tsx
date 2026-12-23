import { getProducts } from "@/lib/api";
import { ProductBrowser } from "@/components/product-browser";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-wider text-indigo-600">Our collection</p>
        <h1 className="mt-2 text-4xl font-black">Browse products</h1>
        <p className="mt-3 text-slate-600">Search by product name or narrow the list by category.</p>
      </div>
      <ProductBrowser products={products} />
    </main>
  );
}
