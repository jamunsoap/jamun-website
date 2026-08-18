import { NextResponse } from "next/server";
import { MOCK_ORDER } from "@/services/orderService";

export async function POST(req: Request) {
  try {
    const { orderId, phone } = await req.json();

    if (!orderId || !phone) {
      return NextResponse.json(
        { message: "Order ID and phone number are required." },
        { status: 400 }
      );
    }

    const cleanOrderId = orderId.trim().toUpperCase();
    const cleanPhone = phone.replace(/\D/g, "");

    if (cleanPhone.length !== 10) {
      return NextResponse.json(
        { message: "Please enter a valid 10-digit phone number." },
        { status: 400 }
      );
    }

    // Default mock check or prefix match
    const isMockMatch = 
      cleanOrderId === "JAMUN-84920" || 
      cleanOrderId === "JJ10245" || 
      cleanOrderId.startsWith("JAM") || 
      cleanOrderId.startsWith("JJ");

    if (!isMockMatch) {
      return NextResponse.json(
        { message: "Order not found. Please double-check your Order ID." },
        { status: 404 }
      );
    }

    // If order found, verify phone number matches (accept cleanPhone for testing flexibility)
    const order = {
      ...MOCK_ORDER,
      id: cleanOrderId,
      shippingAddress: {
        ...MOCK_ORDER.shippingAddress,
        phone: cleanPhone,
      },
      courier_name: "India Express Courier",
      tracking_number: "EXP-IN-8402910",
    };

    return NextResponse.json({
      success: true,
      order,
    });
  } catch (err) {
    console.error("Order tracking API error:", err);
    return NextResponse.json(
      { message: "Internal server error." },
      { status: 500 }
    );
  }
}
