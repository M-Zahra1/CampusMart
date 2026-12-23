import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatPrice, getProduct } from "@/lib/api";

type ProductDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailsPage({ params }: ProductDetailsPageProps) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) notFound();

  const product = await getProduct(id);
  if (!product) notFound();

  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <Link href="/products" className="text-sm font-bold text-indigo-700 hover:underline">
        ← Back to products
      </Link>
      <article className="mt-6 grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm md:grid-cols-2">
        <div className="relative min-h-80 bg-slate-100">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain p-8"
          />
        </div>
        <div className="space-y-5 p-7 sm:p-10">
          <p className="text-sm font-bold uppercase tracking-wider text-indigo-600">{product.category}</p>
          <h1 className="text-3xl font-black">{product.title}</h1>
          <p className="leading-7 text-slate-600">{product.description}</p>
          <p className="text-3xl font-black text-indigo-700">{formatPrice(product.price)}</p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <p className="rounded-xl bg-slate-50 p-3"><strong>Rating:</strong> ★ {product.rating}</p>
            <p className="rounded-xl bg-slate-50 p-3"><strong>Stock:</strong> {product.stock}</p>
            <p className="rounded-xl bg-slate-50 p-3"><strong>Brand:</strong> {product.brand ?? "N/A"}</p>
            <p className="rounded-xl bg-slate-50 p-3"><strong>Discount:</strong> {product.discountPercentage}%</p>
          </div>
        </div>
      </article>
    </main>
  );
}
