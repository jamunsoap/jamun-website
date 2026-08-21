"use client";

import React from "react";
import { Order } from "@/types/order";

interface OrderStatusCardProps {
  order: Order;
}

export default function OrderStatusCard({ order }: OrderStatusCardProps) {
  const itemNames = order.items.map(item => item.product.title).join(", ");
  const totalQty = order.items.reduce((acc, item) => acc + item.quantity, 0);

  const getStatusLabel = (status: Order["orderStatus"]) => {
    switch (status) {
      case "PLACED": return "Order Confirmed";
      case "DISPATCHED": return "Dispatched / Left Warehouse";
      case "IN_TRANSIT": return "In Transit";
      case "OUT_FOR_DELIVERY": return "Out for Delivery";
      case "DELIVERED": return "Delivered Successfully";
      case "CANCELLED": return "Cancelled";
      default: return status;
    }
  };

  return (
    <div className="w-full border border-[var(--jamun-lilac)]/45 rounded-2xl bg-white p-5 md:p-6 shadow-xs flex flex-col gap-4">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h3 className="font-serif font-bold text-base text-[var(--jamun-royal)]">
            Order ID: #{order.id}
          </h3>
          <p className="text-[11px] text-[var(--muted-slate-purple)] font-semibold mt-1">
            Placed on {order.date}
          </p>
        </div>
        <span className={`badge-jamun font-bold text-xs px-3 py-1 rounded-full border ${
          order.orderStatus === "CANCELLED"
            ? "bg-red-50 text-red-700 border-red-200"
            : "bg-[var(--soft-lilac-mist)] text-[var(--jamun-royal)] border-[var(--jamun-lilac)]/30"
        }`}>
          {getStatusLabel(order.orderStatus)}
        </span>
      </div>

      <hr className="border-[var(--jamun-lilac)]/15" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        {/* Product Details */}
        <div className="flex flex-col gap-1">
          <span className="font-bold text-[var(--muted-slate-purple)] uppercase tracking-wider text-[10px]">
            Product Details
          </span>
          <p className="font-semibold text-[var(--jamun-midnight)]">
            {itemNames || "Jadui Jamun Antioxidant Bar"}
          </p>
          <p className="text-[var(--muted-slate-purple)]">
            Qty: {totalQty} {totalQty === 1 ? "pack" : "packs"}
          </p>
        </div>

        {/* Pricing & Estimation */}
        <div className="flex flex-col gap-1 sm:border-l sm:border-[var(--jamun-lilac)]/15 sm:pl-4">
          <span className="font-bold text-[var(--muted-slate-purple)] uppercase tracking-wider text-[10px]">
            Total Amount
          </span>
          <p className="font-extrabold text-sm text-[var(--jamun-royal)] font-serif">
            ₹{order.totalAmount}
          </p>
          <span className="text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded-md font-semibold self-start mt-1">
            {order.paymentStatus === "PAID" ? "PAID SECURELY" : "COD CONFIRMED"}
          </span>
        </div>
      </div>
    </div>
  );
}
