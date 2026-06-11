"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cartItems } = useCart();

  // Total number of items across all cart entries
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-green-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="text-2xl font-bold tracking-tight hover:text-green-100 transition">
          🛒 FreshMart
        </Link>

        {/* Navigation links */}
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-green-200 transition">
            Home
          </Link>
          <Link
            href="/cart"
            className="bg-white text-green-700 px-4 py-2 rounded-full font-semibold hover:bg-green-100 transition"
          >
            Cart ({totalItems})
          </Link>
        </div>
      </div>
    </nav>
  );
}
