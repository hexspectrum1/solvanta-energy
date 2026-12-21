// Typed access to the demo catalogue. Phase 3 replaces this with Supabase queries.
import { products as raw, categories as rawCategories, productUrl as rawUrl } from './data/products.js';

export type Spec = [string, string];
export type Product = {
  id: string;
  img: string;
  cat: string;
  catLabel: string;
  name: string;
  price: number;
  unit: string;
  badges: { t: string; eco?: boolean }[];
  specs: Spec[];
  table: Spec[];
  features: string[];
  featured?: number;
};

export const products = raw as unknown as Product[];
export const categories = rawCategories as { id: string; label: string }[];
export const productUrl = rawUrl as (p: Product) => string;

export const findProduct = (cat: string, id: string) => products.find((p) => p.cat === cat && p.id === id);
