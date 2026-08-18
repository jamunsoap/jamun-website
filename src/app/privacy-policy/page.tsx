import type { Metadata } from "next";
import {
  PolicyLayout,
  PolicySection,
  PolicyList,
} from "@/components/legal/PolicyLayout";

export const metadata: Metadata = {
  title: "Privacy Policy | Jamun Soap — Your Data, Protected",
  description:
    "Read the official Jamun Soap privacy policy. Learn how we collect, use, and protect your personal information when you shop with us.",
  keywords: [
    "Jamun Soap privacy policy",
    "personal data protection",
    "secure payments skincare",
    "natural skincare data safety",
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      label="LEGAL POLICY"
      heading="Your Privacy Matters To Us"
      description="At Jamun Soap, we respect your personal information and are committed to protecting it. Here's exactly how we handle your data."
      tldr="We collect only the info needed to process your orders. We don't sell your data. All payments are secured with 256-bit SSL encryption."
      lastUpdated="August 2026"
    >
      {/* Section 1 */}
      <PolicySection title="Information We Collect">
        <p>When you shop with us, we collect the following information to process and deliver your order:</p>
        <PolicyList
          items={[
            "Full name",
            "Email address",
            "Phone number",
            "Shipping address",
            "Payment information (processed securely — never stored on our servers)",
          ]}
        />
      </PolicySection>

      {/* Section 2 */}
      <PolicySection title="How We Use Your Information">
        <p>Your information is used strictly for:</p>
        <PolicyList
          items={[
            "Processing and delivering your orders",
            "Providing customer support and order updates",
            "Improving our website experience",
            "Sending order confirmations and relevant updates",
          ]}
        />
      </PolicySection>

      {/* Section 3 */}
      <PolicySection title="Payment Security">
        <PolicyList
          items={[
            "Payment Partners: All payments are processed via PCI-DSS compliant gateways (Razorpay / Cashfree / PayU).",
            "Encryption: 256-bit SSL encryption protects all your transactions.",
            "Accepted Methods: UPI (GPay, PhonePe, Paytm), Credit/Debit Cards (Visa, MasterCard, RuPay), Net Banking, Cash on Delivery (COD).",
          ]}
        />
      </PolicySection>

      {/* Section 4 */}
      <PolicySection title="Data Protection">
        <p>
          We do not sell, trade, or share your personal information with any unauthorized third parties.
          Your data is used solely to deliver your orders and support your experience with Jamun Soap.
        </p>
      </PolicySection>

      {/* Section 5 */}
      <PolicySection title="Cookies">
        <p>
          Our website uses essential cookies to ensure proper functionality and improve your browsing
          experience. We do not use tracking cookies for advertising purposes.
        </p>
      </PolicySection>

      {/* Section 6 */}
      <PolicySection title="Contact For Privacy">
        <p>
          For any privacy-related queries, please contact us at:{" "}
          <a
            href="mailto:support.jamunsoap@gmail.com"
            className="text-[#391959] font-semibold underline underline-offset-2 hover:text-[#562574] transition-colors"
          >
            support.jamunsoap@gmail.com
          </a>
        </p>
      </PolicySection>
    </PolicyLayout>
  );
}
