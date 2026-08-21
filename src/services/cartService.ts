import { CartItem, CartSummary } from "@/types/cart";
import { fetchApi } from "./apiClient";

export const FREE_SHIPPING_THRESHOLD = 449;
export const STANDARD_SHIPPING_FEE = 49;

export const cartService = {
  calculateSummary(items: CartItem[]): CartSummary {
    const subtotal = items.reduce(
      (sum, item) => sum + item.selectedPack.price * item.quantity,
      0
    );

    const discountAmount = 0;
    const isEligibleForFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
    const shippingFee = items.length === 0 ? 0 : isEligibleForFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
    const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee);

    return {
      subtotal,
      discountAmount,
      shippingFee,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      amountNeededForFreeShipping,
      isEligibleForFreeShipping,
      grandTotal,
    };
  },
};
