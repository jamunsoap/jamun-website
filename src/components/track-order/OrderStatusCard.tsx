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
    <div className="w-full border border-[var(--jamun-lilac)]/45 rounded-2xl bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-5">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h3 className="font-sans font-bold text-sm tracking-wide text-[var(--jamun-royal)] uppercase">
            Order ID: #{order.id}
          </h3>
          <p className="text-[11px] text-[var(--muted-slate-purple)] font-medium mt-1">
            Placed on {order.date}
          </p>
        </div>
        <span className={`font-sans font-bold text-[10px] sm:text-xs px-3.5 py-1 rounded-full border tracking-wide uppercase ${
          order.orderStatus === "CANCELLED"
            ? "bg-red-50 text-red-600 border-red-200"
            : "bg-[var(--soft-lilac-mist)] text-[var(--jamun-royal)] border-[var(--jamun-lilac)]/30"
        }`}>
          {getStatusLabel(order.orderStatus)}
        </span>
      </div>

      <hr className="border-[var(--jamun-lilac)]/10" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
        {/* Product Details */}
        <div className="flex flex-col gap-1.5">
          <span className="font-bold text-[var(--muted-slate-purple)] uppercase tracking-wider text-[9px]">
            Product Details
          </span>
          <p className="font-semibold text-[var(--jamun-midnight)] leading-relaxed">
            {itemNames || "Jadui Jamun Soap"}
          </p>
          <p className="text-[var(--muted-slate-purple)] font-medium">
            Qty: {totalQty} {totalQty === 1 ? "pack" : "packs"}
          </p>
        </div>

        {/* Pricing & Estimation */}
        <div className="flex flex-col gap-1.5 sm:border-l sm:border-[var(--jamun-lilac)]/15 sm:pl-5">
          <span className="font-bold text-[var(--muted-slate-purple)] uppercase tracking-wider text-[9px]">
            Total Amount
          </span>
          <p className="font-sans font-black text-lg text-[var(--jamun-royal)]">
            ₹{order.totalAmount}
          </p>
          <span className="text-[9px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md font-bold tracking-wide uppercase self-start mt-0.5 border border-emerald-100">
            {order.paymentStatus === "PAID" ? "PAID SECURELY" : "COD CONFIRMED"}
          </span>
        </div>
      </div>
    </div>
  );
}
