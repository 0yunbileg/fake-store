"use client";
import React, { useEffect, useState } from "react";
import { Product } from "@/type/product";
import { useRouter } from "next/navigation";
import Button from "react-bootstrap/Button";
import { MdFavorite, MdFavoriteBorder } from "react-icons/md";
import Image from "next/image";

const ProductCard = ({ product }: { product: Product }) => {
  const router = useRouter();
  const [isFavorite, setFavorite] = useState(false);

  const handleFavouriteClick = () => {
    const existingFavourites = localStorage.getItem("favourites");
    let favourites = existingFavourites ? JSON.parse(existingFavourites) : [];
    if (!favourites.find((fav: Product) => fav.id === product.id)) {
      favourites.push(product);
      setFavorite(true);
      localStorage.setItem("favourites", JSON.stringify(favourites));
      alert("Added to favourites!");
    } else {
      setFavorite(false);
      const updatedFavourites = favourites.filter(
        (fav: Product) => fav.id !== product.id
      );
      localStorage.setItem("favourites", JSON.stringify(updatedFavourites));
      alert("Removed from favourites!");
    }
  };

  return (
    <div className="bg-black border-1 border-[#0B192C] !w-[18rem] transition hover:scale-110 rounded-2xl p-4 gap-4 flex flex-col justify-between">
      <div className="flex items-center justify-center p-4 w-[16rem] h-[16rem]">
        <Image
          className="max-w-[16rem] max-h-[16rem]"
          src={product.image}
          alt={product.title}
          width={500}
          height={500}
        />
      </div>
      <div className="">
        <div>{product.title}</div>
        <div className="flex justify-between mt-4 items-center">
          <div>${product.price}</div>
          <Button
            className="transition hover:scale-110 !text-sm !bg-[#FF6500] !border-none !rounded-full"
            onClick={() => router.push(`/products/${product.id}`)}
          >
            Details
          </Button>
          <Button
            className="transition hover:scale-110 !bg-[#FF6500] !border-none !rounded-full"
            onClick={handleFavouriteClick}
          >
            {isFavorite ? <MdFavorite /> : <MdFavoriteBorder />}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
