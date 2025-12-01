import { useState, useEffect } from "react";
import { getProducts } from "../services/productService";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function load() {
      const data = await getProducts();
      setProducts(data);
    }
    load();
  }, []);

  return (
    <div>
      <h2>Producten</h2>

      {products.length === 0 ? (
        <p>Geen producten gevonden...</p>
      ) : (
        <ul>
          {products.map((p) => (
            <li key={p.id}>
              <strong>{p.name}</strong> — €{p.startPrice}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ProductList;
