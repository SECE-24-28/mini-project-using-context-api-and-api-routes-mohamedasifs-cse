"use client";

import Image from "next/image";
import { CartItem as CartItemType } from "@/context/CartContext";
import { useCart } from "@/context/CartContext";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4">
      {/* Product Image */}
      <div className="relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden">
        <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
      </div>

      {/* Product Info */}
      <div className="flex-1">
        <p className="font-semibold text-gray-800 text-base">{item.name}</p>
        <p className="text-green-600 font-bold">₹{item.price}</p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => decreaseQuantity(item.id)}
          className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 font-bold text-gray-700 flex items-center justify-center transition"
        >
          −
        </button>
        <span className="w-6 text-center font-semibold text-gray-800">{item.quantity}</span>
        <button
          onClick={() => increaseQuantity(item.id)}
          className="w-8 h-8 rounded-full bg-green-500 hover:bg-green-600 text-white font-bold flex items-center justify-center transition"
        >
          +
        </button>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => removeFromCart(item.id)}
        className="text-red-400 hover:text-red-600 text-sm font-medium ml-2 transition"
      >
        Remove
      </button>
    </div>
  );
}
