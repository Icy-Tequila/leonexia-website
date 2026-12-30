"use client";

import { useEffect } from "react";
import { Picture } from "@/components/Picture";
import { serviceDetails } from "@/data/serviceDetails";
import type { serviceGroups } from "@/data/services";

// One list of services. Each row opens and closes. Arriving from a menu link (for example
// /services/#branding) opens that row.
export function ServiceList({ services }: { services: (typeof serviceGroups)[number]["services"] }) {
  useEffect(() => {
    const open = (id: string) => {
      if (!services.some((service) => service.id === id)) return;
      const row = document.getElementById(id);
      if (!(row instanceof HTMLDetailsElement)) return;
      row.open = true;
      setTimeout(() => row.scrollIntoView({ block: "start" }), 100);
    };
    const fromAddress = () => open(window.location.hash.slice(1));
    // Menu links clicked while already on this page do not reload it, so watch the clicks too.
    const fromClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a[href*='/services/#']");
      if (link) open(link.getAttribute("href")!.split("#")[1]);
    };
    fromAddress();
    window.addEventListener("hashchange", fromAddress);
    document.addEventListener("click", fromClick);
    return () => {
      window.removeEventListener("hashchange", fromAddress);
      document.removeEventListener("click", fromClick);
    };
  }, [services]);

  return (
    <div className="border-b border-deep/10">
      {services.map((service, i) => {
        const detail = serviceDetails[service.id];
        return (
          <details key={service.id} id={service.id} className="group scroll-mt-6 border-t border-deep/10">
            <summary className="flex cursor-pointer list-none items-center gap-4 py-5 lg:gap-6 lg:py-10 [&::-webkit-details-marker]:hidden">
              <span className="w-6 font-display text-xs font-medium tracking-[0.14em] text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1">
                <span className="block font-display text-xl tracking-[-0.01em] lg:text-[22px]">{service.label}</span>
                <span className="mt-1 block text-sm text-muted">{detail.summary}</span>
              </span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-green transition group-open:rotate-180">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <div className="pb-7 pl-10 lg:pl-12">
              <p className="text-[15px] leading-relaxed text-body">{detail.more}</p>
              {detail.included && (
                <>
                  <h3 className="mt-5 font-display text-[11px] font-medium tracking-[0.14em] text-green uppercase">What&apos;s included</h3>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {detail.included.map((item) => <li key={item} className="rounded-full border border-deep/10 px-3 py-1.5 text-[12.5px] text-body">{item}</li>)}
                  </ul>
                </>
              )}
              <h3 className="mt-5 font-display text-[11px] font-medium tracking-[0.14em] text-green uppercase">Real-life examples</h3>
              <ul className="mt-2.5 space-y-2.5">
                {detail.examples.map((example) => (
                  <li key={example} className="flex gap-3 text-sm leading-normal">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-green" />
                    {example}
                  </li>
                ))}
              </ul>
              <div className="mt-5 grid grid-cols-2 gap-3.5">
                {detail.pictures.map((picture) => (
                  <figure key={picture.caption}>
                    <Picture src={picture.src} alt={picture.caption} label="Image coming soon" className="h-28 w-full rounded-2xl sm:h-40" />
                    <figcaption className="mt-2 text-xs text-muted">{picture.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </details>
        );
      })}
    </div>
  );
}
