

console.log("Programa Iniciado")

const BASE_URL = "https://fakestoreapi.com";
const args = process.argv.slice(2);

async function getAllProducts() {
  try {
    const res = await fetch(`${BASE_URL}/products`);
    const data = await res.json();
    console.table(data);


  } catch (error) {
    console.error("Error al obtener productos:", error);
  }
}

async function getProductById(id) {
  try {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    const data = await res.json();
    console.log(data);


  } catch (error) {
    console.error("Error al obtener producto:", error);
  }
}

async function createProduct(title, price, category) {
  try {
    const res = await fetch(`${BASE_URL}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, price: Number(price), category }),
    });
    const data = await res.json();
    console.log("Producto creado:", data);


  } catch (error) {
    console.error("Error al crear producto:", error);
  }
}

async function deleteProduct(id) {
  try {
    const res = await fetch(`${BASE_URL}/products/${id}`, { method: "DELETE" });
    const data = await res.json();
    console.log("Producto eliminado:", data);
  } catch (error) {
    console.error("Error al eliminar producto:", error);
  }
}

async function main() {
  const [method, resource, arg1, arg2, arg3] = args;

  if (method === "GET" && resource === "products") {
    await getAllProducts();

    
  } else if (method === "GET" && resource?.startsWith("products/")) {
    const id = resource.split("/")[1];
    await getProductById(id);


  } else if (method === "POST" && resource === "products") {
    if (!arg1 || !arg2 || !arg3) {
      console.log("X Uso: npm run start POST products <title> <price> <category>");
      return;
    }
    await createProduct(arg1, arg2, arg3);


  } else if (method === "DELETE" && resource?.startsWith("products/")) {
    const id = resource.split("/")[1];
    await deleteProduct(id);


  } else {

  }
}

main();