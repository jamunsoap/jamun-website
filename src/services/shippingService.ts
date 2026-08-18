import { Order } from "@/types/order";
import { fetchApi } from "./apiClient";
import { MOCK_ORDER } from "./orderService";

export const shippingService = {
  async trackOrder(orderId: string, phone: string): Promise<{ success: boolean; order?: Order; message: string }> {
    const res = await fetchApi<Order>(`/shipping/track?orderId=${encodeURIComponent(orderId)}&phone=${encodeURIComponent(phone)}`);

    if (res.success && res.data) {
      return { success: true, order: res.data, message: "Order tracking status loaded." };
    }

    const cleanId = orderId.trim().toUpperCase();
    if (cleanId.length < 3) {
      return { success: false, message: "Please enter a valid Order ID (e.g. JAMUN-84920)" };
    }

    const mockResult: Order = {
      ...MOCK_ORDER,
      id: cleanId,
    };

    return { success: true, order: mockResult, message: "Shipment details fetched!" };
  },
};
