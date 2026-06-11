"use client";

import Image from "next/image";
import { Product } from "@/context/CartContext";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
      {/* Product Image */}
      <div className="relative w-full h-48">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
      </div>

      {/* Product Details */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        {/* Category badge */}
        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full w-fit font-medium">
          {product.category}
        </span>

        <h2 className="text-gray-800 font-semibold text-lg">{product.name}</h2>
        <p className="text-green-600 font-bold text-xl">₹{product.price}</p>

        {/* Add to Cart */}
        <button
          onClick={() => addToCart(product)}
          className="mt-auto bg-green-600 text-white py-2 rounded-xl font-medium hover:bg-green-700 active:scale-95 transition-all duration-200"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
