"use client";

import { useCartContext } from "@/context/CartContext";

export function useCart() {
  const context = useCartContext();

  const totalItemsCount = context.cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return {
    ...context,
    totalItemsCount,
    isEmpty: context.cartItems.length === 0,
  };
}
