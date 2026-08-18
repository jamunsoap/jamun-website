import { PackOption, Product } from "./product";

export interface CartItem {
  id: string; // unique item instance id
  productId: string;
  product: Product;
  selectedPack: PackOption;
  quantity: number;
}

export interface CartSummary {
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  freeShippingThreshold: number;
  amountNeededForFreeShipping: number;
  isEligibleForFreeShipping: boolean;
  grandTotal: number;
}
