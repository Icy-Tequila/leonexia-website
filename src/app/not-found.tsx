import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { wrap } from "@/components/PageParts";

export const metadata: Metadata = { title: "Page not found" };

// Shown for any address that doesn't exist.
export default function NotFound() {
  return (
    <div className="grid-bg">
      <div className={`${wrap} flex min-h-[70vh] flex-col items-center justify-center pt-24 pb-20 text-center`}>
        <h1 className="font-display text-[44px] leading-tight font-light tracking-[-0.035em] lg:text-[64px]">Page not found.</h1>
        <p className="mt-5 max-w-[420px] leading-relaxed text-muted">The address may be wrong, or the page may have moved.</p>
        <Button href="/" className="mt-8">Back to Home</Button>
      </div>
    </div>
  );
}
