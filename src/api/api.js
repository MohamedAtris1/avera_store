const BASE = "https://dummyjson.com";

export async function getProducts(limit = 200) {
  const res = await fetch(`${BASE}/products?limit=${limit}`);
  const data = await res.json();
  return data.products || [];
}
export async function getProduct(id) {
  const res = await fetch(`${BASE}/products/${id}`);
  if (!res.ok) return null;
  return await res.json();
}
export async function getCategories() {
  const res = await fetch(`${BASE}/products/categories`);
  if (!res.ok) return [];
  return await res.json();
}
export async function getProductsByCategory(cat, limit = 50) {
  const res = await fetch(
    `${BASE}/products/category/${encodeURIComponent(cat)}?limit=${limit}`
  );
  if (!res.ok) return [];
  const data = await res.json();
  return data.products || [];
}
export async function getRandomProducts(n = 8) {
  const all = await getProducts(200);
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all.slice(0, n);
}
