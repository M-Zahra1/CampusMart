
export type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  category: string;
  tags?: string[];
  thumbnail: string;
  images: string[];
};

export type ProductsResponse = {
  products: Product[];
  skip: number;
  limit: number;
};
