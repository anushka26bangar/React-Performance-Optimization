import React, { useState, useMemo, useCallback } from "react";
import ProductList from "./components/ProductList";

export default function App() {
  // Counter state
  const [count, setCount] = useState(0);

  // Large product list
  const products = useMemo(() => {
    const list = [];
    for (let i = 1; i <= 1000; i++) {
      list.push({ id: i, name: `Product ${i}`, price: Math.floor(Math.random() * 100) + 1 });
    }
    return list;
  }, []); // products never change

  // Optimize total price calculation
  const totalPrice = useMemo(() => {
    console.log("Calculating total price...");
    return products.reduce((acc, product) => acc + product.price, 0);
  }, [products]); // recalculates only if products change

  // Memoize product selection handler
  const handleSelect = useCallback((id) => {
    console.log("Selected product ID:", id);
  }, []); // reference stable, never changes

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Performance Optimization</h1>
      <h2>Total Price: ${totalPrice}</h2>
      <button onClick={() => setCount(count + 1)}>Counter: {count}</button>
      <hr />
      <ProductList products={products} onSelect={handleSelect} />
    </div>
  );
}
