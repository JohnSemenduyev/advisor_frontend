"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface BackButtonProps {
  fallbackHref: string;
  title?: string;
  ariaLabel?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Navigates back to the previous page in browser history when available,
 * falling back to `fallbackHref` if the page was opened directly.
 */
export function BackButton({
  fallbackHref,
  title = "Go back",
  ariaLabel = "Go back",
  className = "ba-back-icon-btn",
  children,
}: BackButtonProps) {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      title={title}
      aria-label={ariaLabel}
      className={className}
    >
      {children ?? <ArrowLeft className="w-4 h-4 text-[#344d5c]" strokeWidth={2} />}
    </button>
  );
}

