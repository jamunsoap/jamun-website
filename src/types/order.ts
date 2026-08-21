import { CartItem } from "./cart";

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email: string;
  streetAddress: string;
  apartment?: string;
  city: string;
  state: string;
  pincode: string;
}

export type PaymentMethod = "UPI" | "CARD" | "COD" | "Razorpay";

export interface TrackingStep {
  title: string;
  description: string;
  timestamp?: string;
  isCompleted: boolean;
  isCurrent: boolean;
}

export interface Order {
  id: string; // e.g. JAMUN-84920
  date: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
  paymentStatus: "PENDING" | "PAID" | "FAILED" | "COD_CONFIRMED";
  orderStatus: "PLACED" | "DISPATCHED" | "IN_TRANSIT" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
  subtotal: number;
  discount: number;
  shippingFee: number;
  totalAmount: number;
  estimatedDelivery: string;
  trackingSteps: TrackingStep[];
  courier_name?: string;
  tracking_number?: string;
}
