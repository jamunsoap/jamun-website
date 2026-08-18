import type { Metadata } from "next";
import {
  PolicyLayout,
  PolicySection,
  PolicyList,
  PolicyTable,
} from "@/components/legal/PolicyLayout";

export const metadata: Metadata = {
  title: "Return & Refund Policy | Jamun Soap Customer Satisfaction",
  description:
    "Read the Jamun Soap return and refund policy. Know your rights for damaged, wrong, or unsatisfactory orders. We're committed to customer satisfaction.",
  keywords: [
    "Jamun Soap refund policy",
    "return policy natural skincare",
    "Jamun Soap exchange policy",
    "skincare refund India",
  ],
};

const returnEligibilityRows = [
  {
    scenario: "Product received damaged",
    eligible: "Yes — replacement or refund",
    yes: true,
  },
  {
    scenario: "Wrong/mismatched product received",
    eligible: "Yes — replacement or refund",
    yes: true,
  },
  {
    scenario: "Opened or used soap (change of mind)",
    eligible: "No — hygiene reasons",
    yes: false,
  },
  {
    scenario: "Sealed, unopened product (change of mind)",
    eligible: "No — returns strictly accepted only for damaged/mismatched items",
    yes: false,
  },
];

export default function RefundPolicyPage() {
  return (
    <PolicyLayout
      label="RETURNS & REFUNDS"
      heading="Our Commitment to You"
      description="Your satisfaction matters to us. We stand behind the quality of every Jamun Soap product. Here's our straightforward return and refund process."
      tldr="Returns are strictly accepted only if the product is received damaged or mismatched. Contact us within 48 hours of delivery with photos and we'll make it right — quickly."
      lastUpdated="August 2026"
    >
      {/* Section 1 — Eligibility Table */}
      <PolicySection title="Return Eligibility">
        <p className="mb-2">
          Here&apos;s a quick reference for whether your return request may be eligible:
        </p>
        <PolicyTable rows={returnEligibilityRows} />
      </PolicySection>

      {/* Section 2 */}
      <PolicySection title="How to Request a Return or Replacement">
        <p className="mb-2">
          If you receive a damaged or incorrect product, please follow these steps:
        </p>
        <PolicyList
          items={[
            "Email us at support.jamunsoap@gmail.com within 48 hours of delivery.",
            "Include your Order ID and a clear description of the issue.",
            "Attach clear photographs of the product and its original packaging.",
            "Our team will review your request and respond within 1-2 business days.",
            "Approved requests will receive a replacement or refund — your choice.",
          ]}
        />
      </PolicySection>

      {/* Section 3 */}
      <PolicySection title="Refund Process & Timeline">
        <PolicyList
          items={[
            "Approved refunds are processed within 5-7 business days of approval.",
            "Refunds are credited to the original payment method used at checkout.",
            "UPI / Card refunds: 3-5 business days after approval.",
            "COD refunds: processed via bank transfer. Provide your bank details when our team contacts you.",
          ]}
        />
      </PolicySection>

      {/* Section 4 */}
      <PolicySection title="Order Cancellation">
        <PolicyList
          items={[
            "Orders can be cancelled within 3 hours of purchase.",
            "Cancellations are NOT possible once a tracking ID is generated or the order is dispatched.",
            "To request a cancellation, email support.jamunsoap@gmail.com immediately with your Order ID.",
          ]}
        />
        <div className="mt-3 bg-[#391959]/5 border border-[#391959]/10 rounded-[12px] px-4 py-3">
          <p className="text-[13px] text-[#391959] font-medium">
            ⚠️ Cancellation window:{" "}
            <span className="font-bold">3 hours from order placement</span>, or before dispatch —
            whichever is earlier.
          </p>
        </div>
      </PolicySection>

      {/* Section 5 */}
      <PolicySection title="Non-Returnable Items">
        <p className="mb-2">The following items cannot be returned under any circumstances:</p>
        <PolicyList
          items={[
            "Change of mind, personal preference, or scent dissatisfaction returns",
            "Opened or used soap bars (hygiene policy)",
            "Products with broken or tampered seals",
            "Items purchased during clearance or sale events (unless damaged in transit)",
          ]}
        />
      </PolicySection>

      {/* Section 6 */}
      <PolicySection title="Contact Us For Return Support">
        <div className="flex flex-col gap-1.5">
          <p>
            <span className="font-semibold text-[#391959]">Email:</span>{" "}
            <a
              href="mailto:support.jamunsoap@gmail.com"
              className="text-[#391959] underline underline-offset-2 hover:text-[#562574] transition-colors"
            >
              support.jamunsoap@gmail.com
            </a>
          </p>
          <p>
            <span className="font-semibold text-[#391959]">Response Time:</span> Within 24-48 hours
          </p>
          <p>
            <span className="font-semibold text-[#391959]">Include in Email:</span> Order ID, issue
            description, and photographs (if applicable)
          </p>
        </div>
      </PolicySection>
    </PolicyLayout>
  );
}
