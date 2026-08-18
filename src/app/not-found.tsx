"use client";

import React from "react";
import Link from "next/link";
import { PageWrapper } from "@/components/layout/PageWrapper";

export default function NotFound() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        header, footer { display: none !important; }
        main { flex: 1; display: flex; flex-direction: column; }
      `}} />
      <div className="flex-1 flex flex-col items-center justify-center min-h-[100vh] bg-[var(--silk-cream-canvas)] text-center px-4">
        <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-[var(--jamun-midnight)] mb-4">
          Oops! This page has washed away.
        </h1>
        <p className="text-base text-[var(--muted-slate-purple)] font-sans max-w-md mb-8">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        <div className="flex items-center gap-4">
          <Link 
            href="/"
            className="btn-jamun-primary uppercase tracking-[0.15em] text-xs px-8"
          >
            Return Home
          </Link>
          
          <button 
            onClick={() => window.location.reload()}
            className="btn-jamun-secondary uppercase tracking-[0.15em] text-xs px-8 bg-transparent"
          >
            Refresh Page
          </button>
        </div>
      </div>
    </>
  );
}
