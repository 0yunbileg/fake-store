"use client";
import React from "react";
import { useEffect } from "react";
import ProductCard from "./ProductCard";

const ProductsSection = () => {
  const [products, setProducts] = React.useState([]);
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((json) => setProducts(json));
  }, []);

  console.log(products);

  return (
    <div className="container pt-[40px]">
      <h2 className="!text-[#FF6500] mb-4">All Products</h2>
      <div className="row gap-4 mb-4">
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductsSection;
