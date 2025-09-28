"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import FavoriteProduct from "@/components/favorites/FavoriteProduct";

export default function FavoritesPage() {
  const [favourites, setFavorites] = useState([]);

  useEffect(() => {
    const existingFavourites = localStorage.getItem("favourites");
    let favourites = existingFavourites ? JSON.parse(existingFavourites) : [];
    setFavorites(favourites);
    console.log(favourites);
  }, []);

  return (
    <div className="bg-[#1E3E62] text-white min-h-[100vh]">
      <div className="container pt-[40px]">
        <h2 className="!text-[#FF6500] mb-4">Favorite Products...</h2>
        <div className="row gap-4">
          {favourites.map((product, index) => (
            <FavoriteProduct key={index} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
