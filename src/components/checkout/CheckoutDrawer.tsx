"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartContext } from "@/context/CartContext";
import { useOrder } from "@/hooks/useOrder";
import { usePayment } from "@/hooks/usePayment";
import CheckoutHeader from "./CheckoutHeader";
import CheckoutSteps from "./CheckoutSteps";
import OrderSummary from "./OrderSummary";
import ContactForm from "./ContactForm";
import AddressForm from "./AddressForm";
import PaymentMethods from "./PaymentMethods";
import CheckoutFooter from "./CheckoutFooter";
import { ShippingAddress } from "@/types/order";

export default function CheckoutDrawer() {
  const router = useRouter();
  const { isCheckoutOpen, closeCheckout, cartSummary, cartItems } = useCartContext();
  const { placeOrder, isSubmitting, errorMessage } = useOrder();
  const { selectedMethod, setSelectedMethod, processPayment, isProcessing } = usePayment();

  // Dynamic shipping calculation based on payment method
  const subtotal = cartSummary.subtotal;
  const isOnlinePayment = selectedMethod !== "COD";
  const isEligibleForFreeShipping = subtotal >= 449;
  const shippingFee = (isOnlinePayment || isEligibleForFreeShipping || cartItems.length === 0) ? 0 : 49;
  const grandTotal = Math.max(0, subtotal + shippingFee);

  const [step, setStep] = useState<"contact" | "address" | "payment">("contact");

  // Form states
  const [contactData, setContactData] = useState({ fullName: "", phone: "", email: "" });
  const [addressData, setAddressData] = useState<{
    streetAddress: string;
    pincode: string;
    city: string;
    state: string;
    landmark?: string;
  }>({
    streetAddress: "",
    pincode: "",
    city: "",
    state: "",
    landmark: "",
  });

  const [generalError, setGeneralError] = useState<string | null>(null);

  if (!isCheckoutOpen) return null;

  const handleContactSubmit = (data: typeof contactData) => {
    setContactData(data);
    setStep("address");
  };

  const handleAddressSubmit = (data: typeof addressData) => {
    setAddressData(data);
    setStep("payment");
  };

  const handleBack = () => {
    if (step === "address") setStep("contact");
    else if (step === "payment") setStep("address");
    else closeCheckout();
  };

  const handleFinalPayment = async () => {
    setGeneralError(null);

    const shippingAddress: ShippingAddress = {
      fullName: contactData.fullName,
      phone: contactData.phone,
      email: contactData.email,
      streetAddress: addressData.streetAddress + (addressData.landmark ? `, Landmark: ${addressData.landmark}` : ""),
      city: addressData.city,
      state: addressData.state,
      pincode: addressData.pincode,
    };

    // 1. Create order in system
    const orderRes = await placeOrder(
      shippingAddress,
      selectedMethod
    );

    if (!orderRes.success || !orderRes.order) {
      setGeneralError(orderRes.message || "Failed to create order. Please try again.");
      return;
    }

    const createdOrder = orderRes.order;

    // 2. Process payment (UPI or CARD → Razorpay popup simulation; COD → Auto Success)
    if (selectedMethod === "COD") {
      closeCheckout();
      router.push(`/order-success?orderId=${createdOrder.id}`);
    } else {
      // UPI / Card Payment simulation (triggers Razorpay popup)
      try {
        const paymentRes = await processPayment(createdOrder.id, createdOrder.totalAmount);

        if (paymentRes.status === "SUCCESS") {
          closeCheckout();
          router.push(`/order-success?orderId=${createdOrder.id}`);
        } else {
          setGeneralError("Payment verification failed. Please try again.");
        }
      } catch (err) {
        setGeneralError("Razorpay Payment Gateway closed or failed. Try again.");
      }
    }
  };

  const handleContinueShopping = () => {
    // Reset states
    setStep("contact");
    setContactData({ fullName: "", phone: "", email: "" });
    setAddressData({ streetAddress: "", pincode: "", city: "", state: "", landmark: "" });
    setGeneralError(null);
    closeCheckout();
  };

  const currentStepNumber = step === "contact" ? 1 : step === "address" ? 2 : 3;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop blur overlay */}
      <div
        className="fixed inset-0 bg-[#1F0F2E]/30 backdrop-blur-[3px] transition-opacity"
        onClick={() => {
          if (!isSubmitting && !isProcessing) {
            closeCheckout();
          }
        }}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        {/* Checkout Drawer (Width: 520px - 600px on desktop, full screen on mobile) */}
        <div className="w-screen max-w-[540px] bg-[#FCFAFD] shadow-2xl flex flex-col md:rounded-l-[24px] border-l border-[#D0B1D4]/40 animate-in slide-in-from-right duration-300">

          {/* Header */}
          <CheckoutHeader
            onBack={handleBack}
            showBack={step !== "contact"}
          />

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-5 md:p-6 flex flex-col gap-6">
            <CheckoutSteps currentStep={currentStepNumber} />

            {/* Collapsible Order Summary */}
            <OrderSummary selectedMethod={selectedMethod} />

            {/* Calming Premium Error Banner for High Traffic/Server Overload (False Phase) */}
            {(generalError || errorMessage) && (
              <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col gap-4 text-left animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-xl shrink-0">
                    🍇
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-[#391959] font-serif">The Berry Best Things Take a Moment! 🌸</h4>
                    <p className="text-xs text-[var(--muted-slate-purple)] mt-1 leading-relaxed">
                      Our servers are currently experiencing super high traffic from skincare lovers. Don&apos;t worry, your cart is 100% safe! Please tap retry below to try again, or contact our support team for instant assistance.
                    </p>
                    {(generalError || errorMessage) && (
                      <p className="text-[10px] text-red-700 font-mono mt-2 bg-red-50/50 p-1.5 rounded-lg border border-red-100/50">
                        Details: {generalError || errorMessage}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5 pl-0 sm:pl-13">
                  <button
                    onClick={handleFinalPayment}
                    disabled={isSubmitting || isProcessing}
                    className="h-9 px-4 bg-[var(--jamun-royal)] hover:bg-[var(--deep-plum)] text-white text-xs font-bold rounded-xl cursor-pointer border-none flex items-center justify-center transition-colors disabled:opacity-50"
                  >
                    Retry Placing Order 🔄
                  </button>
                  <Link
                    href="/contact"
                    className="h-9 px-4 border border-[var(--jamun-royal)]/40 hover:bg-[var(--soft-lilac-mist)]/30 text-[var(--jamun-royal)] text-xs font-semibold rounded-xl flex items-center justify-center transition-colors text-decoration-none"
                  >
                    Contact Support 💬
                  </Link>
                  <button
                    onClick={() => setGeneralError(null)}
                    className="h-9 px-3 text-[var(--muted-slate-purple)] hover:text-[var(--jamun-royal)] text-xs font-medium cursor-pointer bg-transparent border-none"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}

            {/* Current Active Step Form */}
            <div className="bg-white border border-[var(--jamun-lilac)]/45 rounded-2xl p-5 shadow-xs">
              {step === "contact" && (
                <ContactForm
                  initialData={contactData}
                  onSubmit={handleContactSubmit}
                />
              )}

              {step === "address" && (
                <AddressForm
                  initialData={addressData}
                  onSubmit={handleAddressSubmit}
                />
              )}

              {step === "payment" && (
                <div className="flex flex-col gap-6">
                  <PaymentMethods
                    selectedMethod={selectedMethod}
                    onChange={setSelectedMethod}
                  />

                  {/* Pay button */}
                  <button
                    onClick={handleFinalPayment}
                    disabled={isSubmitting || isProcessing}
                    className="w-full h-[52px] bg-gradient-to-r from-[#391959] to-[#67308C] hover:bg-[#562574] text-white font-bold text-sm tracking-wide rounded-[20px] shadow-sm hover:shadow-[0_8px_20px_rgba(103,48,140,0.25)] transition-all duration-300 border-none mt-2 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSubmitting || isProcessing ? (
                      <span className="animate-pulse">PROCESSING ORDER...</span>
                    ) : selectedMethod === "COD" ? (
                      "PLACE ORDER NOW"
                    ) : (
                      "PAY NOW — ₹" + grandTotal
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Policy Footer */}
            <CheckoutFooter onClose={handleContinueShopping} />
          </div>
        </div>
      </div>
    </div>
  );
}
