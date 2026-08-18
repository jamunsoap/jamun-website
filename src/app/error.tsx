"use client";

import { useEffect } from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Jamun Soap Error Boundary Caught:", error);
  }, [error]);

  return (
    <PageWrapper>
      <div className="flex-1 flex flex-col items-center justify-center min-h-[60vh] bg-[var(--silk-cream-canvas)] text-center px-4">
        <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[var(--jamun-midnight)] mb-4">
          Something went wrong!
        </h2>
        <p className="text-base text-[var(--muted-slate-purple)] font-sans max-w-md mb-8">
          We encountered an unexpected error while loading this page. Our team has been notified.
        </p>
        <button
          onClick={() => reset()}
          className="btn-jamun-primary uppercase tracking-[0.15em] text-xs px-8 cursor-pointer"
        >
          Try Again
        </button>
      </div>
    </PageWrapper>
  );
}
