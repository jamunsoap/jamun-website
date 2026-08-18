"use client";

import React from "react";
import { CartProvider, useCartContext } from "@/context/CartContext";
import { CartDrawer } from "./CartDrawer";
import { CheckoutDrawer } from "@/components/checkout";
import { Toast } from "@/components/ui/Toast";

const ToastContainer: React.FC = () => {
  const { toastMessage, hideToast } = useCartContext();
  return <Toast message={toastMessage} onClose={hideToast} />;
};

export const RootProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <CartProvider>
      {children}
      <CartDrawer />
      <CheckoutDrawer />
      <ToastContainer />
    </CartProvider>
  );
};
