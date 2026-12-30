"use client";

import Link from "next/link";
import { useState } from "react";
import { serviceGroups } from "@/data/services";
import { Icon } from "./Icon";

export const menuItemClass =
  "flex min-h-12 items-center gap-3 rounded-xl px-2.5 py-1.5 text-sm text-ink transition hover:bg-green/10 hover:text-green";
export const menuIconBox = "flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-green/10 text-green";

// Shows Design, Build and Grow first; picking one shows its services.
export function ServicesMenu() {
  const [open, setOpen] = useState<number | null>(null);
  const group = open === null ? null : serviceGroups[open];

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="flex items-center gap-2">
          {group && (
            <button type="button" onClick={() => setOpen(null)} aria-label="Back to categories" className="flex size-8 cursor-pointer items-center justify-center rounded-[10px] border border-deep/10 bg-white text-green">
              <Icon path="M15 6l-6 6 6 6" className="size-4" />
            </button>
          )}
          <span className="text-[11px] font-medium tracking-[0.14em] text-muted uppercase">{group?.name ?? "Categories"}</span>
        </span>
        <Link href="/services/" className="rounded-tr-xl rounded-bl-xl bg-green px-4 py-2 text-[13px] text-white">All services</Link>
      </div>

      {group ? (
        <ul>
          {group.services.map((service) => (
            <li key={service.id}>
              <Link href={`/services/#${service.id}`} className={menuItemClass}>
                <span className={menuIconBox}><Icon path={service.icon} className="size-[18px]" /></span>
                {service.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="flex flex-col gap-2">
          {serviceGroups.map((item, index) => (
            <li key={item.name}>
              <button type="button" onClick={() => setOpen(index)} className="flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-deep/10 bg-white p-3 text-left transition hover:bg-[#f5f7f6]">
                <span className={menuIconBox}><Icon path={item.icon} /></span>
                <span className="flex-1">
                  <span className="block font-display text-base">{item.name}</span>
                  <span className="block text-xs text-muted">{item.description}</span>
                </span>
                <Icon path="M9 6l6 6-6 6" className="size-4 text-green" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
