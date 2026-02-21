"use client";

import { useCart } from "../context/CartContext";

type Product = {
  id: number;
  title: string;
  price: number;
};

type AddToCartButtonProps = {
  product: Product;
};

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() =>
        addToCart({
          id: product.id,
          title: product.title,
          price: product.price,
        })
      }
      className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
    >
      Add to Cart
    </button>
  );
}