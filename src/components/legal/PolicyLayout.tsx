import React from "react";
import Link from "next/link";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Section } from "@/components/layout/Section";

/**
 * 🍇 JAMUN SOAP — Shared Policy Page Layout (Server Component)
 * Fully compliant with the responsive breakpoint padding matrix.
 */

// ─── Sub-components ──────────────────────────────────────────────────────────

function PolicyHero({
  label,
  heading,
  description,
  tldr,
}: {
  label: string;
  heading: string;
  description: string;
  tldr: string;
}) {
  return (
    <div className="max-w-3xl mx-auto text-center">
      <span className="text-[11px] font-bold uppercase tracking-widest text-[#5F5266] mb-2 block">
        {label}
      </span>
      <h1 className="font-serif font-semibold text-[#391959] text-3xl sm:text-4xl lg:text-5xl leading-[1.15] tracking-tight mb-4">
        {heading}
      </h1>
      <p className="text-[15px] sm:text-[16px] text-[#5F5266] leading-[1.7] max-w-2xl mx-auto mb-8">
        {description}
      </p>

      {/* TL;DR Card */}
      <div className="inline-flex items-start gap-3 bg-[#F3EBF5] border border-[#D0B1D4]/50 rounded-[16px] px-5 py-4 text-left max-w-xl mx-auto shadow-sm">
        <span className="text-xl shrink-0 mt-0.5">💡</span>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#391959] mb-1">
            TL;DR
          </p>
          <p className="text-[13px] text-[#1F0F2E] leading-relaxed">{tldr}</p>
        </div>
      </div>
    </div>
  );
}

function PolicyCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[var(--card)] border border-[#D0B1D4]/40 rounded-[24px] shadow-[0_4px_24px_rgba(57,25,89,0.05)] p-6 sm:p-8 lg:p-10">
      {children}
    </div>
  );
}

function SupportBanner() {
  return (
    <div className="bg-[#F2DDD0] border border-[#e5cebf] rounded-[24px] p-6 sm:p-8 lg:p-10 text-center">
      <h2 className="font-serif font-semibold text-[#391959] text-xl sm:text-2xl mb-2">
        Have More Questions?
      </h2>
      <p className="text-[14px] text-[#1F0F2E] leading-relaxed mb-6 max-w-md mx-auto">
        Our team is happy to help with any queries about our products, orders, or policies.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 h-[50px] px-7 bg-[#391959] hover:bg-[#562574] text-white text-[13px] font-semibold tracking-wide rounded-[20px] transition-colors duration-200 shadow-[0_4px_14px_rgba(57,25,89,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#391959]/50"
        >
          Contact Us
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
        <Link
          href="/track-order"
          className="inline-flex items-center gap-2 h-[50px] px-7 bg-white border border-[#391959] text-[#391959] hover:bg-[#F3EBF5] text-[13px] font-semibold tracking-wide rounded-[20px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#391959]/50"
        >
          Track My Order
        </Link>
      </div>
    </div>
  );
}

// ─── Main Layout ─────────────────────────────────────────────────────────────

export interface PolicyLayoutProps {
  label: string;
  heading: string;
  description: string;
  tldr: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export function PolicyLayout({
  label,
  heading,
  description,
  tldr,
  lastUpdated,
  children,
}: PolicyLayoutProps) {
  return (
    <PageWrapper>
      {/* 1. Hero Section: centered title and TL;DR summary */}
      <Section type="hero" className="bg-[#F7EADE]">
        <PolicyHero
          label={label}
          heading={heading}
          description={description}
          tldr={tldr}
        />
      </Section>

      {/* 2. Content Card Section: structured legal clauses */}
      <Section type="normal" className="bg-[#F7EADE]">
        {/* Last Updated Row */}
        <div className="flex items-center justify-end mb-4">
          <p className="text-[11px] text-[#5F5266]">
            Last updated:{" "}
            <span className="font-semibold text-[#391959]">{lastUpdated}</span>
          </p>
        </div>

        {/* Main Content Card */}
        <PolicyCard>{children}</PolicyCard>
      </Section>

      {/* 3. Help Section: Support CTA banner */}
      <Section type="small" className="bg-[#F7EADE]">
        <SupportBanner />
      </Section>
    </PageWrapper>
  );
}

// ─── Policy Section Helpers ───────────────────────────────────────────────────

export function PolicySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-8 last:mb-0">
      <h3 className="font-serif font-semibold text-[#391959] text-lg sm:text-xl mb-3 pb-2 border-b border-[#D0B1D4]/40">
        {title}
      </h3>
      <div className="text-[14px] text-[#1F0F2E] leading-[1.8] space-y-2">
        {children}
      </div>
    </section>
  );
}

export function PolicyList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5 mt-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5">
          <span className="mt-[6px] w-1.5 h-1.5 rounded-full bg-[#391959] shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function PolicyTable({
  rows,
}: {
  rows: { scenario: string; eligible: string; yes: boolean }[];
}) {
  return (
    <div className="mt-3 overflow-x-auto rounded-[14px] border border-[#D0B1D4]/40">
      <table className="w-full text-[13px]">
        <thead>
          <tr className="bg-[#F3EBF5]">
            <th className="text-left px-4 py-3 font-semibold text-[#391959] w-[65%]">
              Scenario
            </th>
            <th className="text-left px-4 py-3 font-semibold text-[#391959]">
              Eligible?
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#D0B1D4]/30">
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-[#F3EBF5]/40 transition-colors">
              <td className="px-4 py-3 text-[#1F0F2E]">{row.scenario}</td>
              <td className="px-4 py-3">
                <span
                  className={`inline-flex items-center gap-1.5 font-semibold ${
                    row.yes ? "text-[#39770A]" : "text-red-500"
                  }`}
                >
                  <span>{row.yes ? "✅" : "❌"}</span>
                  {row.eligible}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PolicyHighlightCard({
  icon,
  title,
  value,
}: {
  icon: string;
  title: string;
  value: string;
}) {
  return (
    <div className="flex flex-col items-center text-center p-5 bg-[#F3EBF5]/60 border border-[#D0B1D4]/40 rounded-[16px]">
      <span className="text-2xl mb-2">{icon}</span>
      <p className="text-[11px] font-bold uppercase tracking-widest text-[#5F5266] mb-1">
        {title}
      </p>
      <p className="font-serif font-semibold text-[#391959] text-[15px]">{value}</p>
    </div>
  );
}
