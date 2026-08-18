"use client";

import { useState } from "react";
import { PaymentMethod } from "@/types/order";
import { paymentService } from "@/services/paymentService";

export function usePayment() {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>("UPI");
  const [isProcessing, setIsProcessing] = useState(false);

  const processPayment = async (orderId: string, amount: number) => {
    setIsProcessing(true);
    const result = await paymentService.processPayment(orderId, amount, selectedMethod);
    setIsProcessing(false);
    return result;
  };

  return {
    selectedMethod,
    setSelectedMethod,
    isProcessing,
    processPayment,
  };
}
