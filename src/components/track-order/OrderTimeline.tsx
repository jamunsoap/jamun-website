"use client";

import React from "react";
import { Order } from "@/types/order";

interface OrderTimelineProps {
  orderStatus: Order["orderStatus"];
}

export default function OrderTimeline({ orderStatus }: OrderTimelineProps) {
  // Map standard database statuses to timeline index
  const statusLevels: Record<Order["orderStatus"], number> = {
    PLACED: 0,
    DISPATCHED: 1,
    IN_TRANSIT: 1, // Treat In Transit same as Dispatched for the 4 key steps
    OUT_FOR_DELIVERY: 2,
    DELIVERED: 3,
    CANCELLED: -1,
  };

  const currentLevel = statusLevels[orderStatus] ?? 0;

  if (orderStatus === "CANCELLED") {
    return (
      <div className="w-full border border-red-200 rounded-2xl bg-red-50/50 p-6 shadow-sm flex flex-col gap-3">
        <h4 className="font-sans font-bold text-sm text-red-900 border-b border-red-200 pb-2">
          Order Cancelled
        </h4>
        <p className="text-xs text-red-700 font-medium">
          This order has been cancelled and is no longer being processed. If you have any questions or require a refund, please contact support.
        </p>
      </div>
    );
  }

  const steps = [
    {
      title: "Order Placed",
      desc: "Order confirmed successfully.",
      level: 0,
    },
    {
      title: "Dispatched",
      desc: "Package left warehouse.",
      level: 1,
    },
    {
      title: "Out For Delivery",
      desc: "Package arriving today.",
      level: 2,
    },
    {
      title: "Delivered",
      desc: "Successfully delivered.",
      level: 3,
    },
  ];

  return (
    <div className="w-full border border-[var(--jamun-lilac)]/45 rounded-2xl bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-5">
      <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-[var(--jamun-royal)] border-b border-[var(--jamun-lilac)]/10 pb-2.5">
        Shipment Journey
      </h4>

      {/* Desktop Horizontal Timeline (md:flex) */}
      <div className="hidden md:flex items-start justify-between w-full relative py-4 px-2 ">
        {steps.map((step, idx) => {
          const isCompleted = step.level < currentLevel;
          const isCurrent = step.level === currentLevel;
          const isPending = step.level > currentLevel;

          return (
            <div key={idx} className="flex-1 flex flex-col items-center text-center relative group">
              {/* Connector Line */}
              {idx < steps.length - 1 && (
                <div
                  className={`absolute top-4 left-1/2 right-[-50%] h-[3px] z-0 transition-all duration-300 ${
                    step.level < currentLevel
                      ? "bg-green-500"
                      : step.level === currentLevel && currentLevel < 3
                      ? "bg-gradient-to-r from-[var(--jamun-royal)] to-gray-200"
                      : "bg-gray-200"
                  }`}
                />
              )}

              {/* Indicator Circle */}
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300 z-10 ${
                  isCompleted
                    ? "bg-green-500 border-green-500 text-white"
                    : isCurrent
                    ? "bg-[var(--jamun-royal)] border-[var(--jamun-royal)] text-white shadow-[0_0_10px_rgba(57,25,89,0.25)] animate-pulse"
                    : "bg-white border-gray-300 text-gray-400"
                }`}
              >
                {isCompleted ? "✓" : isCurrent ? "●" : "○"}
              </div>

              {/* Title & Desc */}
              <div className="mt-3 px-2 z-10">
                <span
                  className={`text-xs font-bold block ${
                    isCurrent
                      ? "text-[var(--jamun-royal)] font-extrabold"
                      : "text-[var(--jamun-midnight)]"
                  }`}
                >
                  {step.title}
                </span>
                <span className="text-[10px] text-[var(--muted-slate-purple)] font-medium leading-tight block mt-1 max-w-[140px] mx-auto">
                  {step.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Vertical Timeline (md:hidden) */}
      <div className="flex md:hidden flex-col gap-6 relative pl-6  border-l-2 border-dashed border-[var(--jamun-lilac)]/30 ml-4 py-2">
        {steps.map((step, idx) => {
          const isCompleted = step.level < currentLevel;
          const isCurrent = step.level === currentLevel;

          return (
            <div key={idx} className="relative flex gap-4 items-start">
              {/* Connector Pin Dot */}
              <div
                className={`absolute left-[-32px] top-1.5 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all duration-300 ${
                  isCompleted
                    ? "bg-green-500 border-green-500 text-white"
                    : isCurrent
                    ? "bg-[var(--jamun-royal)] border-[var(--jamun-royal)] text-white"
                    : "bg-white border-gray-300 text-gray-400"
                }`}
              >
                {isCompleted ? "✓" : isCurrent ? "●" : "○"}
              </div>

              {/* Text info */}
              <div className="flex flex-col">
                <span
                  className={`text-xs font-bold ${
                    isCurrent ? "text-[var(--jamun-royal)] font-extrabold" : "text-[var(--jamun-midnight)]"
                  }`}
                >
                  {step.title}
                </span>
                <span className="text-[10px] text-[var(--muted-slate-purple)] font-medium mt-0.5 leading-normal">
                  {step.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
