"use client";

import React from "react";

export interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center justify-between gap-4 bg-[var(--jamun-midnight)] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-[var(--jamun-lilac)]/40 animate-in fade-in slide-in-from-bottom-5 duration-300 max-w-sm">
      <div className="text-sm font-medium">{message}</div>
      <button
        onClick={onClose}
        className="text-gray-400 hover:text-white transition-colors p-1 rounded-full touch-target text-xs"
        aria-label="Close notification"
      >
        ✕
      </button>
    </div>
  );
};
