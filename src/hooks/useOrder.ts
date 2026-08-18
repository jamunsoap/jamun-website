"use client";

import { useState } from "react";
import { Order, PaymentMethod, ShippingAddress } from "@/types/order";
import { orderService } from "@/services/orderService";
import { useCart } from "./useCart";

export function useOrder() {
  const { cartItems, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const placeOrder = async (
    shippingAddress: ShippingAddress,
    paymentMethod: PaymentMethod
  ) => {
    if (cartItems.length === 0) {
      setErrorMessage("Your cart is empty.");
      return { success: false, message: "Cart is empty" };
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const response = await orderService.createOrder({
      items: cartItems,
      shippingAddress,
      paymentMethod,
    });

    setIsSubmitting(false);

    if (response.success && response.order) {
      setPlacedOrder(response.order);
      clearCart();
      return { success: true, order: response.order };
    } else {
      setErrorMessage(response.message);
      return { success: false, message: response.message };
    }
  };

  return {
    placeOrder,
    placedOrder,
    isSubmitting,
    errorMessage,
  };
}
