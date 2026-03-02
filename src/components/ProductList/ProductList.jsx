import React, { useState, useEffect } from "react";
import "./ProductList.css";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch("https://api.escuelajs.co/api/v1/products");

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="product-container">
        {Array(6)
          .fill()
          .map((_, i) => (
            <div className="product-card skeleton-card" key={i}>
              <div className="skeleton-image"></div>
              <div className="skeleton-title"></div>
              <div className="skeleton-price"></div>
              <div className="skeleton-button"></div>
            </div>
          ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-box">
        <h2>{error}</h2>
        <button onClick={fetchProducts}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="product-container">
      {products.map((product) => (
        <div className="product-card" key={product.id}>
          <img src={product.images} alt={product.title} />
          <h3>{product.title}</h3>
          <p>₹ {product.price}</p>
          <button>Buy Now</button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;