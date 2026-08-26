"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartContext } from "@/context/CartContext";
import { useOrder } from "@/hooks/useOrder";
import { usePayment } from "@/hooks/usePayment";
import CheckoutSteps from "./CheckoutSteps";
import OrderSummary from "./OrderSummary";
import ContactForm from "./ContactForm";
import AddressForm from "./AddressForm";
import PaymentMethods from "./PaymentMethods";
import CheckoutFooter from "./CheckoutFooter";
import { ShippingAddress } from "@/types/order";

export const CheckoutPageContent: React.FC = () => {
  const router = useRouter();
  const { cartItems, cartSummary } = useCartContext();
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

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--silk-cream-canvas)] flex items-center justify-center p-4">
        <div className="bg-white border border-[var(--jamun-lilac)]/45 rounded-3xl p-8 max-w-md w-full text-center shadow-xs">
          <div className="w-16 h-16 rounded-full bg-[var(--soft-lilac-mist)] flex items-center justify-center text-3xl mx-auto mb-4">
            🛍️
          </div>
          <h1 className="text-2xl font-serif font-bold text-[var(--jamun-royal)] mb-2">
            Your Cart is Empty
          </h1>
          <p className="text-xs sm:text-sm text-[var(--muted-slate-purple)] font-medium mb-6">
            Please add items to your cart before proceeding to checkout.
          </p>
          <Link
            href="/product/jadui-jamun-soap"
            className="inline-flex items-center justify-center h-11 px-6 gradient-jamun-bg text-white font-bold text-xs rounded-full shadow-xs"
          >
            EXPLORE PRODUCTS 🍇
          </Link>
        </div>
      </div>
    );
  }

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
    else router.push("/cart");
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

    // 1. Create order
    const orderRes = await placeOrder(
      shippingAddress,
      selectedMethod
    );

    if (!orderRes.success || !orderRes.order) {
      setGeneralError(orderRes.message || "Failed to create order. Please try again.");
      return;
    }

    const createdOrder = orderRes.order;

    // 2. Process payment (UPI or CARD -> Razorpay; COD -> Auto Success)
    if (selectedMethod === "COD") {
      router.push(`/order-success?orderId=${createdOrder.id}`);
    } else {
      try {
        const paymentRes = await processPayment(createdOrder.id, createdOrder.totalAmount);
        
        if (paymentRes.status === "SUCCESS") {
          router.push(`/order-success?orderId=${createdOrder.id}`);
        } else {
          setGeneralError("Payment verification failed. Please try again.");
        }
      } catch (err) {
        setGeneralError("Razorpay Payment Gateway closed or failed. Try again.");
      }
    }
  };

  const currentStepNumber = step === "contact" ? 1 : step === "address" ? 2 : 3;

  return (
    <div className="min-h-screen bg-[var(--silk-cream-canvas)]">
      
      {/* 1. Distraction-Free Focused Header */}
      <header className="w-full bg-white/95 border-b border-[var(--jamun-lilac)]/40 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl gradient-jamun-bg flex items-center justify-center text-white text-lg">
              🍇
            </div>
            <span className="font-serif font-extrabold text-xl text-[var(--jamun-royal)]">
              Jamun Soap
            </span>
          </Link>

          <div className="flex items-center gap-3 text-xs font-semibold text-[var(--muted-slate-purple)]">
            <span className="text-[10px] sm:text-xs">🔒 Secure Checkout</span>
            <Link href="/cart" className="text-[var(--jamun-royal)] hover:underline font-bold shrink-0">
              ← Return to Cart
            </Link>
          </div>
        </div>
      </header>

      {/* 2. Main Checkout Body (Desktop 2-Column Split) */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Form Steps */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Step Navigation Progress */}
            <div className="bg-white border border-[var(--jamun-lilac)]/45 rounded-2xl p-4 sm:p-5 shadow-xs">
              <CheckoutSteps currentStep={currentStepNumber} />
            </div>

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

            {/* Active Form Step */}
            <div className="bg-white border border-[var(--jamun-lilac)]/45 rounded-2xl p-5 sm:p-6 shadow-xs">
              {step === "contact" && (
                <ContactForm 
                  initialData={contactData} 
                  onSubmit={handleContactSubmit} 
                />
              )}

              {step === "address" && (
                <div>
                  <button
                    onClick={handleBack}
                    className="text-xs font-bold text-[var(--jamun-royal)] hover:underline mb-4 cursor-pointer bg-transparent border-none"
                  >
                    ← Back to Contact Info
                  </button>
                  <AddressForm 
                    initialData={addressData} 
                    onSubmit={handleAddressSubmit} 
                  />
                </div>
              )}

              {step === "payment" && (
                <div className="flex flex-col gap-6">
                  <button
                    onClick={handleBack}
                    className="text-xs font-bold text-[var(--jamun-royal)] hover:underline cursor-pointer bg-transparent border-none text-left"
                  >
                    ← Back to Shipping Address
                  </button>

                  <PaymentMethods 
                    selectedMethod={selectedMethod} 
                    onChange={setSelectedMethod} 
                  />

                  {/* Submit Pay button */}
                  <button
                    onClick={handleFinalPayment}
                    disabled={isSubmitting || isProcessing}
                    className="w-full h-[52px] gradient-jamun-bg hover:opacity-95 text-white font-bold text-sm tracking-wide rounded-[20px] shadow-sm hover:shadow-[0_8px_20px_rgba(103,48,140,0.25)] transition-all border-none mt-2 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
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

            <CheckoutFooter onClose={() => router.push("/")} />
          </div>

          {/* Right Column: Order Summary Panel */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-[var(--jamun-lilac)]/45 rounded-2xl p-5 sm:p-6 shadow-xs sticky top-24">
              <OrderSummary selectedMethod={selectedMethod} />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default CheckoutPageContent;
