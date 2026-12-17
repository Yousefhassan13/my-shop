import type {
  ApiResponse,
  Product,
  ProductResponse,
} from '../data/products.js';

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch('https://dummyjson.com/products');
  if (!res.ok) throw new Error('Failed to load products');

  const data: ApiResponse = await res.json();
  const products: Product[] = data.products.map((product) => ({
    id: product.id,
    name: product.title,
    description: product.description,
    price: product.price,
    image: product.thumbnail,
    category: product.category,
    reviews: [],
  }));
  return products;
}

export async function fetchProduct(id: number): Promise<Product> {
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  if (res.status === 404) throw new Error('Product not found');
  if (!res.ok) throw new Error('Failed to load product');

  const p: ProductResponse = await res.json();
  const product: Product = {
    id: p.id,
    name: p.title,
    description: p.description,
    price: p.price,
    image: p.thumbnail,
    category: p.category,
    reviews: [],
  };
  return product;
}
