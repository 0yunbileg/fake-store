"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import ProductDetails from "@/components/Details/ProductDetails";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((json) => setProduct(json));
  }, [id]);

  return (
    <div className="bg-[#1E3E62] text-white min-h-[100vh]">
      <div className="container">
        <ProductDetails product={product} />
      </div>
    </div>
  );
}
