const BASE_URL = "https://products-2c548-default-rtdb.firebaseio.com";

// Get all products
export const getProducts = async () => {
  const res = await fetch(`${BASE_URL}/.json`);
  if (!res.ok) throw new Error("Failed to fetch products");
  const data = await res.json();

  // Firebase often returns objects → convert to array
  const productsArray = Array.isArray(data) ? data : Object.values(data).flat();
  return productsArray;
};

// Get single product by ID (fetch all and find)
export const getProductById = async (id) => {
  const products = await getProducts();
  return products.find(p => p.id == id) || null;
};
