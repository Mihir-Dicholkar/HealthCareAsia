import type { Product } from "@/context/ProductContext";

// If you already have a central API URL, use that instead
const API_URL =
  import.meta.env.VITE_PUBLIC_API_URL || "http://localhost:5000";

/**
 * Fetch all products from backend
 */
export const fetchProducts = async (): Promise<Product[]> => {
  const res = await fetch(`${API_URL}/api/products`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include", // safe to keep (cookies / auth)
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch products (${res.status})`);
  }

  const data = await res.json();

  // In case backend wraps data
  // return data.products ?? data;
  return data;
};
