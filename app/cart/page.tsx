"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import CartItem from "@/components/CartItem";

export default function CartPage() {
  const { cartItems } = useCart();

  // Calculate totals using reduce
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Empty cart state
  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="text-6xl mb-4">🛒</p>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty.</h2>
        <p className="text-gray-400 mb-6">Looks like you haven&apos;t added anything yet.</p>
        <Link
          href="/"
          className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Your Cart 🛍️</h1>

      {/* Cart Items List */}
      <div className="flex flex-col gap-4">
        {cartItems.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      {/* Cart Summary */}
      <div className="mt-8 bg-white rounded-2xl shadow-md p-6 space-y-3">
        <h2 className="text-xl font-bold text-gray-800 border-b pb-2">Order Summary</h2>
        <div className="flex justify-between text-gray-600">
          <span>Total Items</span>
          <span className="font-semibold">{totalItems}</span>
        </div>
        <div className="flex justify-between text-green-700 text-lg font-bold">
          <span>Total Price</span>
          <span>₹{totalPrice}</span>
        </div>
        <button className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition mt-2">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
