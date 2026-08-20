import React from "react";
import { Grid } from "@/components/layout/Grid";
import { ContactCard } from "./ContactCard";

// Custom SVG Icons
const MailIcon = () => (
  <svg className="w-5 h-5 text-[#67308C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeLinecap="round" strokeLinejoin="round"/>
    <polyline points="22,6 12,13 2,6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg className="w-5 h-5 text-[#25D366]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export const ContactOptions: React.FC = () => {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <Grid cols={2} gap="medium">
        <ContactCard
          icon={<MailIcon />}
          heading="Email Support"
          value="support.jamunsoap@gmail.com"
          href="mailto:support.jamunsoap@gmail.com"
          description="For product questions, collaborations, and order help."
          responseBadge="⏱ Reply within 24 hours"
          ariaLabel="Email Jamun Soap Customer Care at support.jamunsoap@gmail.com"
        />
        <ContactCard
          icon={<WhatsAppIcon />}
          heading="WhatsApp Support"
          value="Chat With Our Team"
          href="https://wa.me/918849764720?text=Hello%20Jamun%20Soap%2C%20I%20have%20a%20query%20about%20my%20skincare%20order."
          description="Quick assistance for shipping status, order changes, and queries."
          responseBadge="⚡ Quick reply"
          ariaLabel="Chat with Jamun Soap Support on WhatsApp"
          isWhatsApp
        />
      </Grid>
    </div>
  );
};

export default ContactOptions;
