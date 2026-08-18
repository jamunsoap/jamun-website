import type { Metadata } from "next";
import {
  PolicyLayout,
  PolicySection,
  PolicyList,
} from "@/components/legal/PolicyLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions | Jamun Soap Website Terms of Use",
  description:
    "Read the terms and conditions governing the use of the Jamun Soap website and purchase of our natural skincare products.",
  keywords: [
    "Jamun Soap terms and conditions",
    "natural skincare terms of use",
    "Jamun Soap website terms",
    "skincare product terms India",
  ],
};

export default function TermsPage() {
  return (
    <PolicyLayout
      label="LEGAL TERMS"
      heading="Terms & Conditions"
      description="By accessing our website and purchasing our products, you agree to the following terms. Please read them carefully before placing an order."
      tldr="By shopping here, you agree to our usage terms. Our products are handcrafted from natural ingredients, so minor natural variations in color, texture, or scent are completely normal."
      lastUpdated="August 2026"
    >
      {/* Section 1 */}
      <PolicySection title="Acceptance of Terms">
        <p>
          By using the Jamun Soap website and/or purchasing our products, you agree to be bound by these
          terms and conditions. If you do not agree with any part of these terms, please do not use our
          website or place an order.
        </p>
      </PolicySection>

      {/* Section 2 */}
      <PolicySection title="Product Information">
        <PolicyList
          items={[
            "We make every effort to provide accurate product descriptions, ingredient lists, and images.",
            "Due to the handcrafted, natural nature of Jamun Soap products, minor variations in color, scent, or texture between batches are normal and expected.",
            "Product images are representative only. The final product may vary slightly in appearance.",
          ]}
        />
      </PolicySection>

      {/* Section 3 */}
      <PolicySection title="Orders & Payments">
        <PolicyList
          items={[
            "Orders are confirmed only after successful payment is received.",
            "Customers must provide accurate and complete shipping details. Jamun Soap is not responsible for non-delivery due to incorrect address information.",
            "All prices are in Indian Rupees (INR) and are inclusive of applicable taxes.",
          ]}
        />
      </PolicySection>

      {/* Section 4 */}
      <PolicySection title="Intellectual Property">
        <p>
          All content on this website — including the Jamun Soap logo, product images, text, branding,
          and design elements — is the exclusive intellectual property of Jamun Soap. Unauthorized use,
          reproduction, modification, or distribution is strictly prohibited.
        </p>
      </PolicySection>

      {/* Section 5 */}
      <PolicySection title="Limitation of Liability">
        <p>
          Jamun Soap shall not be liable for any indirect, incidental, or consequential damages arising
          from the use of our products or website. Our total liability is limited to the value of the
          specific order placed by the customer.
        </p>
      </PolicySection>

      {/* Section 6 */}
      <PolicySection title="Governing Law">
        <p>
          These terms are governed by and construed in accordance with the laws of India. Any disputes
          arising from or in connection with these terms shall be subject to the exclusive jurisdiction
          of courts in Gujarat, India.
        </p>
      </PolicySection>

      {/* Section 7 */}
      <PolicySection title="Changes to Terms">
        <p>
          We reserve the right to update or modify these terms at any time without prior notice.
          Continued use of the website after any changes constitutes your acceptance of the revised
          terms. We recommend reviewing this page periodically.
        </p>
      </PolicySection>
    </PolicyLayout>
  );
}
