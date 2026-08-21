import { CartItem } from "@/types/cart";
import { Order, PaymentMethod, ShippingAddress } from "@/types/order";
import { fetchApi } from "./apiClient";

export interface CreateOrderPayload {
  items: CartItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
}

export const MOCK_ORDER: Order = {
  id: "JAMUN-84920",
  date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
  items: [],
  shippingAddress: {
    fullName: "Priya Sharma",
    phone: "9876543210",
    email: "priya@example.com",
    streetAddress: "102 Heritage Heights, MG Road",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560001",
  },
  paymentMethod: "UPI",
  paymentStatus: "PAID",
  orderStatus: "DISPATCHED",
  subtotal: 699,
  discount: 70,
  shippingFee: 0,
  totalAmount: 629,
  estimatedDelivery: "3-5 Business Days",
  trackingSteps: [
    { title: "Order Placed", description: "Your order has been confirmed", isCompleted: true, isCurrent: false },
    { title: "Packed & Dispatched", description: "Shipped via Express Courier", isCompleted: true, isCurrent: true },
    { title: "Out for Delivery", description: "Courier partner assigned", isCompleted: false, isCurrent: false },
    { title: "Delivered", description: "Safe package handoff", isCompleted: false, isCurrent: false },
  ],
};

function mapBackendOrder(backendOrder: any): Order {
  if (!backendOrder) return MOCK_ORDER;

  const customer = backendOrder.customer || {};
  const shipping = backendOrder.shipping_address || {};
  const payment = backendOrder.payment || {};
  const pricing = backendOrder.pricing || {};
  const status = backendOrder.status || {};

  const items = Array.isArray(backendOrder.items)
    ? backendOrder.items.map((item: any, index: number) => ({
        id: item.id ? String(item.id) : `cart-item-${index}`,
        product: {
          id: String(item.product_id),
          slug: "jadui-jamun-soap",
          title: item.name,
          subtitle: "",
          tagline: "",
          description: "",
          rating: 5,
          reviewCount: 1,
          inStock: true,
          images: ["/images/front-box-all.png"],
          packOptions: [],
          ingredients: [],
          usageInstructions: [],
          reviews: [],
          features: [],
        },
        selectedPack: {
          id: "pack-1",
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          originalPrice: item.price,
          discountPercentage: 0,
        },
        quantity: item.quantity,
      }))
    : [];

  const trackingSteps =
    Array.isArray(backendOrder.timeline) && backendOrder.timeline.length > 0
      ? backendOrder.timeline.map((step: any, idx: number, arr: any[]) => ({
          title: step.status,
          description: step.comment || "",
          timestamp: step.formatted_time || "",
          isCompleted: true,
          isCurrent: idx === arr.length - 1,
        }))
      : [
          { title: "Order Placed", description: "Your order has been confirmed", isCompleted: true, isCurrent: true },
          { title: "Packed & Dispatched", description: "Shipped via Express Courier", isCompleted: false, isCurrent: false },
          { title: "Out for Delivery", description: "Courier partner assigned", isCompleted: false, isCurrent: false },
          { title: "Delivered", description: "Safe package handoff", isCompleted: false, isCurrent: false },
        ];

  let frontendStatus: Order["orderStatus"] = "PLACED";
  const rawStatus = String(status.current).toLowerCase();
  if (rawStatus === "confirmed" || rawStatus === "placed" || rawStatus === "pending" || rawStatus === "packed") {
    frontendStatus = "PLACED";
  } else if (rawStatus === "dispatched" || rawStatus === "shipped") {
    frontendStatus = "DISPATCHED";
  } else if (rawStatus === "in_transit") {
    frontendStatus = "IN_TRANSIT";
  } else if (rawStatus === "out_for_delivery") {
    frontendStatus = "OUT_FOR_DELIVERY";
  } else if (rawStatus === "delivered") {
    frontendStatus = "DELIVERED";
  } else if (rawStatus === "cancelled") {
    frontendStatus = "CANCELLED";
  }

  return {
    id: backendOrder.order_number || String(backendOrder.id),
    date: backendOrder.formatted_date || new Date(backendOrder.created_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    items: items,
    shippingAddress: {
      fullName: customer.name || "",
      phone: customer.phone || "",
      email: customer.email || "",
      streetAddress: shipping.street || "",
      city: shipping.city || "",
      state: shipping.state || "",
      pincode: shipping.pincode || "",
    },
    paymentMethod: payment.method || "COD",
    paymentStatus: payment.is_paid ? "PAID" : "PENDING",
    orderStatus: frontendStatus,
    subtotal: pricing.items_price || 0,
    discount: pricing.discount || 0,
    shippingFee: pricing.shipping_price || 0,
    totalAmount: pricing.total_price || 0,
    estimatedDelivery: "3-5 Business Days",
    trackingSteps: trackingSteps,
  };
}

export const orderService = {
  async createOrder(payload: CreateOrderPayload): Promise<{ success: boolean; order?: Order; message: string }> {
    const backendPayload = {
      customer_name: payload.shippingAddress.fullName,
      customer_phone: payload.shippingAddress.phone,
      customer_email: payload.shippingAddress.email || null,
      street: payload.shippingAddress.streetAddress + (payload.shippingAddress.apartment ? `, ${payload.shippingAddress.apartment}` : ''),
      city: payload.shippingAddress.city,
      state: payload.shippingAddress.state,
      pincode: payload.shippingAddress.pincode,
      country: "India",
      payment_method: payload.paymentMethod,
      items: payload.items.map((item) => {
        let backendProductId = 1;
        const packId = String(item.selectedPack.id);
        if (packId === "pack-2" || packId === "pack_2" || packId === "2") {
          backendProductId = 2;
        } else if (packId === "pack-3" || packId === "pack_3" || packId === "3") {
          backendProductId = 3;
        }
        return {
          product_id: backendProductId,
          quantity: item.quantity,
        };
      }),
    };

    const res = await fetchApi<{ success: boolean; message: string; order: any }>("/orders", {
      method: "POST",
      body: JSON.stringify(backendPayload),
    });

    if (res.success && res.data && res.data.order) {
      return {
        success: true,
        order: mapBackendOrder(res.data.order),
        message: res.data.message || "Order placed successfully!",
      };
    }

    return {
      success: false,
      message: res.message || "Failed to place order.",
    };
  },

  async getOrderById(orderId: string): Promise<Order | null> {
    const res = await fetchApi<{ data: any } | any>(`/orders/${orderId}`);
    if (res.success && res.data) {
      const data = res.data;
      const orderObj = data.data ? data.data : data;
      return mapBackendOrder(orderObj);
    }
    return null;
  },

  async trackOrder(query: string): Promise<{ success: boolean; order?: Order; message?: string }> {
    const res = await fetchApi<{ success: boolean; order: any }>(`/orders/track?query=${encodeURIComponent(query)}`);
    if (res.success && res.data && res.data.order) {
      return {
        success: true,
        order: mapBackendOrder(res.data.order),
      };
    }
    return {
      success: false,
      message: res.message || "Order not found.",
    };
  },
};
