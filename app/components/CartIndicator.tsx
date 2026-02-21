"use client";

import { useCart } from "../context/CartContext";

export default function CartIndicator() {
  const { cart } = useCart();

  return (
    <span className="ml-2 text-sm bg-blue-600 text-white px-2 py-1 rounded-full">
      {cart.length}
    </span>
  );
}