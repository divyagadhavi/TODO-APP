import { useState } from "react";
import "./ProductList.css";

function ProductList() {
  const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Headphones", price: 3000 },
  ];

  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="products-wrapper">
      <h2>Products</h2>

      <ul className="products-list">
        {products.map((item) => (
          <li
            key={item.name}
            className={`product-item ${
              selectedProduct === item.name ? "active" : ""
            }`}
            onClick={() => setSelectedProduct(item.name)}
          >
            <span className="product-name">{item.name}</span>
            <span className="product-price">₹{item.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
