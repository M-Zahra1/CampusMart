
import type { Product, ProductsResponse } from "@/lib/types";

const API_URL = "https://dummyjson.com";

// Example conversion rate: 1 USD = 280 PKR
const USD_TO_PKR = 280;

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${API_URL}/products?limit=30`, {
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    throw new Error("Unable to load products. Please try again later.");
  }

  const data: ProductsResponse = await response.json();
  return data.products;
}

export async function getProduct(id: string): Promise<Product | null> {
  const response = await fetch(`${API_URL}/products/${id}`, {
    next: { revalidate: 300 },
  });

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new Error("Unable to load this product. Please try again later.");
  }

  return (await response.json()) as Product;
}

export function formatPrice(priceInUsd: number): string {
  const priceInPkr = priceInUsd * USD_TO_PKR;

  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(priceInPkr);
}
