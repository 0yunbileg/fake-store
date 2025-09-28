import React from "react";
import { Product } from "@/type/product";
import Image from "next/image";
import { FaStar } from "react-icons/fa";

const ProductDetails = ({ product }: { product: Product | null }) => {
  if (!product) return <div>Loading...</div>;
  const a = [];
  for (let i = 0; i < product.rating.rate; i++) {
    a.push(<FaStar color="#FF6500" />);
  }
  return (
    <div className="pt-[40px] flex flex-col md:flex-row gap-6">
      <div className="flex items-center">
        <Image
          src={product.image}
          alt={product.title}
          width={200}
          height={200}
        />
      </div>
      <div className="max-w-[600px] p-4">
        <h3>{product.title}</h3>
        <p>
          <b>Category: </b>
          {product.category}
        </p>
        <p>
          <b>Description: </b>
          {product.description}
        </p>
        <p>
          <b>Price: </b>${product.price}
        </p>
        <div>
          <p>
            <b>Rating: </b>
            {product.rating.rate} ({product.rating.count} reviews)
          </p>
          <div className="flex">{a.map((star) => star)}</div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
