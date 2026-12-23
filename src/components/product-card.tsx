import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/api";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative h-52 bg-slate-100">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-contain p-4"
          />
        </div>
        <div className="space-y-2 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            {product.category}
          </p>
          <h2 className="line-clamp-2 min-h-12 font-bold text-slate-900">{product.title}</h2>
          <div className="flex items-center justify-between">
            <p className="text-lg font-extrabold text-indigo-700">{formatPrice(product.price)}</p>
            <p className="text-sm text-amber-600">★ {product.rating.toFixed(1)}</p>
          </div>
          <span className="inline-block pt-1 text-sm font-semibold text-indigo-700">
            View details →
          </span>
        </div>
      </Link>
    </article>
  );
}
