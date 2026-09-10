"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CartItem, CartSummary } from "@/types/cart";
import { PackOption, Product } from "@/types/product";
import { cartService } from "@/services/cartService";
import { fetchApi } from "@/services/apiClient";
import { jaduiJamunSoap } from "@/data/product";

interface CartContextType {
  cartItems: CartItem[];
  cartSummary: CartSummary;
  product: Product;
  isCartDrawerOpen: boolean;
  isCheckoutOpen: boolean;
  toastMessage: string | null;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  addToCart: (product: Product, pack: PackOption, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  hideToast: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = "jamun_soap_cart_v1";

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [product, setProduct] = useState<Product>(jaduiJamunSoap);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setCartItems(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to parse cart from localStorage", e);
    }
  }, []);

  // Sync prices with backend on mount
  useEffect(() => {
    const syncPrices = async () => {
      try {
        const res = await fetchApi<any>("/products");
        if (res.success && res.data) {
          const productsArray = Array.isArray(res.data) ? res.data : (res.data.data || []);
          const updatedProduct = {
            ...jaduiJamunSoap,
            packOptions: jaduiJamunSoap.packOptions.map(pack => ({ ...pack }))
          };
          
          productsArray.forEach((backendProduct: any) => {
            const id = Number(backendProduct.id);
            const price = Number(backendProduct.discount_price || backendProduct.price);
            const originalPrice = Number(backendProduct.price);
            const discountPercentage = originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
            
            if (id === 1) {
              if (updatedProduct.packOptions[0]) {
                updatedProduct.packOptions[0].price = price;
                updatedProduct.packOptions[0].originalPrice = originalPrice;
                updatedProduct.packOptions[0].discountPercentage = discountPercentage;
              }
              // Safely reflect backend title/description if customized by admin
              if (backendProduct.name) updatedProduct.title = backendProduct.name;
              if (backendProduct.short_description) updatedProduct.tagline = backendProduct.short_description;
              if (backendProduct.description) updatedProduct.description = backendProduct.description;
            } else if (id === 2 && updatedProduct.packOptions[1]) {
              updatedProduct.packOptions[1].price = price;
              updatedProduct.packOptions[1].originalPrice = originalPrice;
              updatedProduct.packOptions[1].discountPercentage = discountPercentage;
            } else if (id === 3 && updatedProduct.packOptions[2]) {
              updatedProduct.packOptions[2].price = price;
              updatedProduct.packOptions[2].originalPrice = originalPrice;
              updatedProduct.packOptions[2].discountPercentage = discountPercentage;
            }
          });
          
          setProduct(updatedProduct);

          // Update existing cart items with new prices
          setCartItems((prevItems) => {
            return prevItems.map((item) => {
              const matchingPack = updatedProduct.packOptions.find(p => p.id === item.selectedPack.id);
              if (matchingPack) {
                return {
                  ...item,
                  product: updatedProduct,
                  selectedPack: {
                    ...item.selectedPack,
                    price: matchingPack.price,
                    originalPrice: matchingPack.originalPrice,
                    discountPercentage: matchingPack.discountPercentage
                  }
                };
              }
              return item;
            });
          });
        }
      } catch (err) {
        console.error("Failed to sync prices with backend", err);
      }
    };
    syncPrices();
  }, []);

  // Save cart changes
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  }, [cartItems]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const openCartDrawer = () => setIsCartDrawerOpen(true);
  const closeCartDrawer = () => setIsCartDrawerOpen(false);

  const openCheckout = () => {
    setIsCartDrawerOpen(false);
    setIsCheckoutOpen(true);
  };
  const closeCheckout = () => setIsCheckoutOpen(false);

  const addToCart = (product: Product, pack: PackOption, quantity: number = 1) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.productId === product.id && item.selectedPack.id === pack.id
      );

      if (existingIndex > -1) {
        const updated = [...prevItems];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      const newItem: CartItem = {
        id: `${product.id}-${pack.id}`,
        productId: product.id,
        product,
        selectedPack: pack,
        quantity,
      };

      return [...prevItems, newItem];
    });

    showToast(`🛒 Added ${pack.name} to your cart!`);
    setIsCartDrawerOpen(true);
  };

  const removeFromCart = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast("Item removed from cart");
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartSummary = cartService.calculateSummary(cartItems);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartSummary,
        product,
        isCartDrawerOpen,
        isCheckoutOpen,
        toastMessage,
        openCartDrawer,
        closeCartDrawer,
        openCheckout,
        closeCheckout,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        hideToast: () => setToastMessage(null),
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCartContext = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCartContext must be used within a CartProvider");
  }
  return context;
};
