import type { Metadata } from "next";
import {
  PolicyLayout,
  PolicySection,
  PolicyList,
  PolicyHighlightCard,
} from "@/components/legal/PolicyLayout";

export const metadata: Metadata = {
  title: "Shipping & Delivery Policy | Jamun Soap India",
  description:
    "Learn about Jamun Soap's shipping and delivery process. Orders ship within 1-2 business days with estimated delivery in 3-7 business days across India.",
  keywords: [
    "Jamun Soap shipping policy",
    "natural soap delivery India",
    "Jamun Soap order tracking",
    "skincare delivery time India",
  ],
};

export default function ShippingPolicyPage() {
  const highlights = [
    { icon: "⏱", title: "Processing Time", value: "1-2 Business Days" },
    { icon: "🚚", title: "Delivery Time", value: "3-7 Business Days" },
    { icon: "📦", title: "Packaging", value: "Safe & Eco-Friendly" },
  ];

  return (
    <PolicyLayout
      label="SHIPPING INFO"
      heading="Shipping & Delivery Information"
      description="We want your Jamun Soap to reach you fresh and safe. Here's everything you need to know about how we pack, ship, and deliver your order."
      tldr="Orders ship within 1-2 business days. Delivery typically takes 3-7 business days. Shipping charges are shown at checkout. Free shipping may apply above a minimum order value."
      lastUpdated="August 2026"
    >
      {/* Shipping Highlight Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {highlights.map((card) => (
          <PolicyHighlightCard
            key={card.title}
            icon={card.icon}
            title={card.title}
            value={card.value}
          />
        ))}
      </div>

      {/* Section 1 */}
      <PolicySection title="Order Processing">
        <PolicyList
          items={[
            "All orders are processed within 1-2 business days (Monday–Saturday, excluding public holidays).",
            "Once your order is dispatched, you will receive a tracking number via SMS and/or email.",
            "Orders placed on Sundays or holidays are processed on the next working day.",
          ]}
        />
      </PolicySection>

      {/* Section 2 */}
      <PolicySection title="Delivery Time">
        <PolicyList
          items={[
            "Metro cities (Mumbai, Delhi, Bangalore, etc.): 3-5 business days",
            "Tier 2 & Tier 3 cities: 5-7 business days",
            "Remote or rural areas: May take slightly longer depending on courier availability",
          ]}
        />
      </PolicySection>

      {/* Section 3 */}
      <PolicySection title="Shipping Charges">
        <PolicyList
          items={[
            "Shipping charges are calculated at checkout based on your order total and delivery location.",
            "Free shipping may be available above a minimum order value — visible on the checkout page.",
          ]}
        />
      </PolicySection>

      {/* Section 4 */}
      <PolicySection title="Order Tracking">
        <p>
          You can track your order directly on our website using your Order ID. Alternatively, contact
          us at{" "}
          <a
            href="mailto:support.jamunsoap@gmail.com"
            className="text-[#391959] font-semibold underline underline-offset-2 hover:text-[#562574] transition-colors"
          >
            support.jamunsoap@gmail.com
          </a>{" "}
          with your Order ID for a status update.
        </p>
      </PolicySection>

      {/* Section 5 */}
      <PolicySection title="Damaged or Lost in Transit">
        <p className="mb-2">
          If your order arrives damaged or with tampered packaging, please follow these steps:
        </p>
        <PolicyList
          items={[
            "Contact us within 48 hours of delivery.",
            "Share your Order ID and clear photographs of the damaged product and its packaging.",
            "Our team will review and arrange a replacement or refund after verification.",
          ]}
        />
      </PolicySection>

      {/* Section 6 */}
      <PolicySection title="Shipping Locations">
        <p>
          We currently ship across <strong className="text-[#391959]">India only</strong>. International
          shipping is not available at this time. We hope to expand our reach soon!
        </p>
      </PolicySection>
    </PolicyLayout>
  );
}
