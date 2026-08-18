"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { orderService } from "@/services/orderService";
import { Order } from "@/types/order";
import SuccessHero from "./SuccessHero";
import OrderSummaryCard from "./OrderSummaryCard";
import DeliveryInfo from "./DeliveryInfo";
import TrustBadges from "./TrustBadges";
import OrderActions from "./OrderActions";

export default function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get("orderId");
  
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [showWebNotification, setShowWebNotification] = useState(false);

  useEffect(() => {
    if (order) {
      // 1. Request permission for native browser notifications and send if granted
      if (typeof window !== "undefined" && "Notification" in window) {
        Notification.requestPermission().then((permission) => {
          if (permission === "granted") {
            const notification = new Notification("🍇 Order Placed Successfully!", {
              body: `Thank you, ${order.shippingAddress.fullName}! Your order #${order.id} is confirmed. Tap to track your package.`,
              icon: "/favicon.ico",
              tag: `order-confirm-${order.id}`,
            });

            notification.onclick = () => {
              window.focus();
              router.push(`/track-order?query=${order.id}`);
            };
          }
        });
      }

      // 2. Trigger floating custom in-website notification after 1.2 seconds
      const timer = setTimeout(() => {
        setShowWebNotification(true);
      }, 1200);

      return () => clearTimeout(timer);
    }
  }, [order, router]);

  useEffect(() => {
    if (!orderId) {
      // If accessed directly without orderId, redirect to shop root
      router.replace("/");
      return;
    }

    const fetchOrder = async () => {
      setLoading(true);
      try {
        const orderData = await orderService.getOrderById(orderId);
        setOrder(orderData);
      } catch (err) {
        console.error("Error fetching order details", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--silk-cream-canvas)]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[var(--jamun-lilac)] border-t-[var(--jamun-royal)] rounded-full animate-spin" />
          <span className="text-xs font-semibold text-[var(--jamun-royal)]">Loading order details...</span>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--silk-cream-canvas)] p-5">
        <div className="max-w-md w-full text-center bg-white border border-[var(--jamun-lilac)]/45 rounded-2xl p-6 shadow-xs flex flex-col gap-4">
          <p className="text-sm font-semibold text-red-600">Order details could not be found.</p>
          <button
            onClick={() => router.push("/")}
            className="btn-jamun-primary py-2.5"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--silk-cream-canvas)] py-10 md:py-16 px-4">
      <div className="max-w-3xl mx-auto flex flex-col gap-8">
        
        {/* Success Hero */}
        <SuccessHero orderId={order.id} />

        {/* 2-Column Split Details on Desktop, Stack on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {/* Left Column: Delivery details & Trust badges */}
          <div className="flex flex-col gap-6 w-full">
            <DeliveryInfo address={order.shippingAddress} />
            <TrustBadges />
          </div>

          {/* Right Column: Order summary details */}
          <div className="flex flex-col gap-4 w-full">
            <OrderSummaryCard
              items={order.items}
              subtotal={order.subtotal}
              discount={order.discount}
              shippingFee={order.shippingFee}
              totalAmount={order.totalAmount}
            />
            {/* Invoice Action Link */}
            <div className="text-center md:text-right px-2">
              <button
                type="button"
                onClick={() => {
                  const printWindow = window.open("", "_blank");
                  if (!printWindow) return;

                  // Tax calculations based on Indian GST (18% for cosmetics / premium soaps)
                  const total = order.totalAmount;
                  const taxableValue = total / 1.18;
                  const totalTax = total - taxableValue;
                  const cgst = totalTax / 2;
                  const sgst = totalTax / 2;

                  printWindow.document.write(`
                    <html>
                      <head>
                        <title>Tax Invoice - INV-2026-${order.id}</title>
                        <style>
                          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; color: #1F0F2E; background: #fff; line-height: 1.5; }
                          .header { border-bottom: 3px double #391959; padding-bottom: 20px; margin-bottom: 25px; display: flex; justify-content: space-between; }
                          .logo { font-size: 26px; font-weight: 800; color: #391959; font-family: Georgia, serif; }
                          .subtitle { font-size: 11px; text-transform: uppercase; tracking-wider; color: #5F5266; font-weight: 600; margin-top: 2px; }
                          .invoice-title { font-size: 22px; font-weight: 800; color: #391959; text-align: right; margin: 0; }
                          .invoice-meta { text-align: right; font-size: 12px; color: #5F5266; margin-top: 5px; }
                          .grid-details { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 30px; }
                          .details-box h4 { border-bottom: 1px solid #D0B1D4; padding-bottom: 5px; margin: 0 0 10px 0; color: #391959; text-transform: uppercase; font-size: 12px; }
                          .details-box p { margin: 3px 0; font-size: 12px; color: #1F0F2E; }
                          .table { width: 100%; border-collapse: collapse; margin: 25px 0; font-size: 12px; }
                          .table th, .table td { border: 1px solid #D0B1D4; padding: 10px; text-align: left; }
                          .table th { background: #F3EBF5; color: #391959; font-weight: 700; }
                          .summary-container { display: flex; justify-content: flex-end; margin-top: 20px; }
                          .summary-table { width: 320px; border-collapse: collapse; font-size: 12px; }
                          .summary-table td { padding: 6px 12px; text-align: right; }
                          .summary-table .label { text-align: left; color: #5F5266; }
                          .summary-table .grand-total { font-size: 16px; font-weight: 800; color: #391959; border-top: 2px solid #391959; padding-top: 10px; }
                          .footer-note { margin-top: 50px; border-top: 1px solid #D0B1D4; padding-top: 20px; font-size: 10px; color: #5F5266; text-align: center; }
                          .sign-box { text-align: right; margin-top: 40px; font-size: 12px; color: #1F0F2E; }
                          .sign-line { border-top: 1px solid #1F0F2E; width: 180px; margin-left: auto; margin-top: 40px; }
                        </style>
                      </head>
                      <body>
                        <div class="header">
                          <div>
                            <div class="logo">🍇 Jamun Soap</div>
                            <div class="subtitle">Pure Antioxidant Skincare</div>
                          </div>
                          <div>
                            <h1 class="invoice-title">TAX INVOICE</h1>
                            <div class="invoice-meta">
                              <p><strong>Invoice No:</strong> INV-2026-${order.id}</p>
                              <p><strong>Date:</strong> ${new Date().toLocaleDateString("en-IN")}</p>
                              <p><strong>HSN Code:</strong> 3401 (Bath Soaps)</p>
                            </div>
                          </div>
                        </div>

                        <div class="grid-details">
                          <div class="details-box">
                            <h4>Sold By (Seller)</h4>
                            <p><strong>Jamun Soap Private Limited</strong></p>
                            <p>Plot No 42, GIDC Industrial Estate,</p>
                            <p>Sector 25, Gandhinagar, Gujarat - 382025</p>
                            <p><strong>GSTIN:</strong> 24AADCJ3401A1Z9</p>
                            <p><strong>PAN:</strong> AADCJ3401A</p>
                            <p><strong>Email:</strong> support.jamunsoap@gmail.com</p>
                          </div>
                          <div class="details-box">
                            <h4>Billing / Shipping Address</h4>
                            <p><strong>${order.shippingAddress.fullName}</strong></p>
                            <p>${order.shippingAddress.streetAddress}</p>
                            <p>${order.shippingAddress.city}, ${order.shippingAddress.state} - ${order.shippingAddress.pincode}</p>
                            <p><strong>Phone:</strong> ${order.shippingAddress.phone}</p>
                            <p><strong>Email:</strong> ${order.shippingAddress.email}</p>
                          </div>
                        </div>

                        <table class="table">
                          <thead>
                            <tr>
                              <th>Description of Goods</th>
                              <th>HSN</th>
                              <th>Qty</th>
                              <th>Rate (INR)</th>
                              <th>Taxable Value</th>
                              <th>GST Rate</th>
                              <th>Total Amount</th>
                            </tr>
                          </thead>
                          <tbody>
                            ${order.items.map(item => {
                              const itemTotal = item.selectedPack.price * item.quantity;
                              const itemTaxable = itemTotal / 1.18;
                              return `
                                <tr>
                                  <td><strong>${item.product.title}</strong><br/>Option: ${item.selectedPack.name}</td>
                                  <td>3401</td>
                                  <td>${item.quantity}</td>
                                  <td>₹${item.selectedPack.price}</td>
                                  <td>₹${itemTaxable.toFixed(2)}</td>
                                  <td>18% (9% CGST + 9% SGST)</td>
                                  <td>₹${itemTotal}</td>
                                </tr>
                              `;
                            }).join("")}
                          </tbody>
                        </table>

                        <div class="summary-container">
                          <table class="summary-table">
                            <tr>
                              <td class="label">Subtotal:</td>
                              <td>₹${order.subtotal.toFixed(2)}</td>
                            </tr>
                            ${order.discount > 0 ? `
                              <tr>
                                <td class="label">Discount:</td>
                                <td>-₹${order.discount.toFixed(2)}</td>
                              </tr>
                            ` : ""}
                            <tr>
                              <td class="label">Taxable Value:</td>
                              <td>₹${taxableValue.toFixed(2)}</td>
                            </tr>
                            <tr>
                              <td class="label">CGST (9.0%):</td>
                              <td>₹${cgst.toFixed(2)}</td>
                            </tr>
                            <tr>
                              <td class="label">SGST (9.0%):</td>
                              <td>₹${sgst.toFixed(2)}</td>
                            </tr>
                            <tr>
                              <td class="label">Shipping & Delivery:</td>
                              <td>${order.shippingFee === 0 ? "FREE" : "₹" + order.shippingFee.toFixed(2)}</td>
                            </tr>
                            <tr class="grand-total">
                              <td class="label">Grand Total (Incl. Tax):</td>
                              <td>₹${total.toFixed(2)}</td>
                            </tr>
                          </table>
                        </div>

                        <div class="sign-box">
                          <p>For <strong>Jamun Soap Private Limited</strong></p>
                          <div class="sign-line"></div>
                          <p style="margin-top: 5px; font-size: 10px; color: #5F5266;">Authorized Signatory</p>
                        </div>

                        <div class="footer-note">
                          <p>This is a computer-generated tax invoice. No physical signature is required.</p>
                          <p>Thank you for shopping with us! Have a healthy bathing ritual. 🍇</p>
                        </div>

                        <script>
                          window.onload = function() { window.print(); }
                        </script>
                      </body>
                    </html>
                  `);
                  printWindow.document.close();
                }}
                className="text-xs font-bold text-[var(--muted-slate-purple)] hover:text-[var(--jamun-royal)] underline cursor-pointer bg-transparent border-none"
              >
                📄 Download Invoice (PDF)
              </button>
            </div>
          </div>
        </div>

        {/* Action Triggers Buttons */}
        <OrderActions 
          orderId={order.id} 
          phone={order.shippingAddress.phone} 
        />
        
        {/* Premium Brand Touch */}
        <div className="text-center mt-6 select-none">
          <p className="font-serif italic text-xs text-[var(--muted-slate-purple)] font-medium">
            &ldquo;Thank you for being a part of the Jadui Jamun family.&rdquo;
          </p>
        </div>

        {/* Floating Custom Website Notification Toast */}
        {showWebNotification && order && (
          <div className="fixed top-4 right-4 z-50 max-w-sm w-[90%] sm:w-full bg-white border border-[var(--jamun-lilac)]/80 rounded-2xl shadow-xl p-4 animate-in slide-in-from-top-4 duration-300 flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-[var(--soft-lilac-mist)] flex items-center justify-center text-xl shrink-0">
              🍇
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-[var(--jamun-royal)] font-serif">Order Confirmed!</h4>
              <p className="text-[11px] text-[var(--muted-slate-purple)] mt-0.5 leading-normal">
                Your order #{order.id} has been placed. You can now track your shipment live.
              </p>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => router.push(`/track-order?query=${order.id}`)}
                  className="h-8 px-3.5 bg-[var(--jamun-royal)] hover:bg-[var(--deep-plum)] text-white text-[10px] font-bold rounded-lg cursor-pointer border-none flex items-center justify-center"
                >
                  Track Now 📦
                </button>
                <button
                  onClick={() => setShowWebNotification(false)}
                  className="h-8 px-3 border border-[var(--jamun-lilac)]/50 hover:bg-[var(--soft-lilac-mist)]/30 text-[var(--muted-slate-purple)] text-[10px] font-semibold rounded-lg cursor-pointer bg-transparent"
                >
                  Dismiss
                </button>
              </div>
            </div>
            <button
              onClick={() => setShowWebNotification(false)}
              className="text-gray-400 hover:text-gray-600 cursor-pointer bg-transparent border-none text-xs"
            >
              ✕
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
