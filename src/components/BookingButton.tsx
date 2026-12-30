"use client";

import { useEffect, useState } from "react";
import { buttonClass } from "./Button";

// Online booking (Cal.com) is not connected yet, so the button says so.
export function BookingButton({
  label = "Schedule a Meeting",
  variant = "primary",
  className = "",
}: {
  label?: string;
  variant?: "primary" | "secondary" | "onDark";
  className?: string;
}) {
  const [showNote, setShowNote] = useState(false);

  useEffect(() => {
    if (!showNote) return;
    const timer = setTimeout(() => setShowNote(false), 2600);
    return () => clearTimeout(timer);
  }, [showNote]);

  return (
    <span className="relative inline-flex">
      <button type="button" onClick={() => setShowNote(true)} className={`${buttonClass(variant)} w-full ${className}`}>
        {label}
      </button>
      <span role="status" className="pointer-events-none absolute top-full left-1/2 z-10 mt-2 -translate-x-1/2">
        {showNote && (
          <span className="block rounded-xl border border-deep/10 bg-white px-4 py-2 text-[13px] whitespace-nowrap text-deep shadow-lg">
            Online booking is coming soon.
          </span>
        )}
      </span>
    </span>
  );
}
