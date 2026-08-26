"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Order } from "@/types/order";
import { orderService } from "@/services/orderService";
import TrackForm from "./TrackForm";
import OrderStatusCard from "./OrderStatusCard";
import OrderTimeline from "./OrderTimeline";
import ShippingDetails from "./ShippingDetails";
import SupportCard from "./SupportCard";

export default function TrackOrderPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryOrderId = searchParams.get("orderId") || searchParams.get("query");
  const queryPhone = searchParams.get("phone");

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Auto-fetch if orderId or phone is present in URL
  useEffect(() => {
    if (queryOrderId || queryPhone) {
      handleTrackLookup(queryOrderId || "", queryPhone || "", false);
    }
  }, [queryOrderId, queryPhone]);

  const handleTrackLookup = async (orderId: string, phone: string, updateUrl: boolean = true) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      // Update URL so it persists on refresh
      if (updateUrl) {
        const params = new URLSearchParams();
        if (orderId) params.set("orderId", orderId.trim());
        if (phone) params.set("phone", phone.trim());
        router.push(`/track-order?${params.toString()}`);
      }

      // Query using orderId first, fallback to phone if not provided
      const query = orderId ? orderId.trim() : phone.trim();
      const res = await orderService.trackOrder(query);

      if (res.success && res.order) {
        setOrder(res.order);
      } else {
        setOrder(null);
        setErrorMsg(res.message || "We couldn't find your order.");
      }
    } catch (err) {
      console.error("Order tracking fetch failure:", err);
      setOrder(null);
      setErrorMsg("Network error. Unable to fetch tracking status.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetSearch = () => {
    setOrder(null);
    setErrorMsg(null);
    // Clear URL parameters cleanly
    router.push("/track-order");
  };



  return (
    <div className="min-h-screen bg-[var(--silk-cream-canvas)] py-10 md:py-16 px-4">
      <div className="max-w-xl mx-auto flex flex-col gap-6">
        
        {/* Page Hero Headers */}
        <div className="text-center flex flex-col gap-2 py-4">
          <h1 className="text-4xl sm:text-5xl lg:text-[46px] font-serif font-normal leading-[1.15] tracking-[-0.02em] text-[var(--jamun-royal)]">
            {order ? "🎉 Shipment Journey" : "Track Your Order"}
          </h1>
          <p className="text-sm sm:text-base text-[var(--muted-slate-purple)] font-medium max-w-sm mx-auto leading-relaxed">
            {order 
              ? "See the real-time shipping progress of your Jadui Jamun Soap order."
              : "Enter your order details to know your delivery status."
            }
          </p>
        </div>

        {order ? (
          /* State 1: Active Order Tracking details */
          <div className="flex flex-col gap-6 animate-in fade-in duration-300">
            {/* Status Card */}
            <OrderStatusCard order={order} />

            {/* Stepper Timeline */}
            <OrderTimeline orderStatus={order.orderStatus} />

            {/* Shipping logistics card */}
            <ShippingDetails 
              courierName={order.courier_name} 
              trackingNumber={order.tracking_number} 
              address={order.shippingAddress} 
            />

            {/* Support banner */}
            <SupportCard />

            {/* Back button */}
            <button
              onClick={handleResetSearch}
              className="w-full text-center text-sm font-semibold text-[var(--jamun-royal)] hover:underline py-2 cursor-pointer mt-2 bg-transparent border-none"
            >
              ← Track another order
            </button>
          </div>
        ) : (
          /* State 2: Find Order Form container */
          <div className="bg-white border border-[var(--jamun-lilac)]/45 rounded-2xl p-5 md:p-6 shadow-xs flex flex-col gap-4">
            <TrackForm 
              onSubmit={handleTrackLookup} 
              isLoading={loading} 
              error={errorMsg} 
            />
          </div>
        )}
      </div>
    </div>
  );
}
