import React from "react";

export default function ProductList({ products, onSelect }) {
  console.log("ProductList rendered"); // for testing re-renders

  return (
    <div>
      <h3>Product List</h3>
      {products.map((product) => (
        <div key={product.id}>
          <span>{product.name} - ${product.price}</span>
          <button onClick={() => onSelect(product.id)}>Select</button>
        </div>
      ))}
    </div>
  );
}
