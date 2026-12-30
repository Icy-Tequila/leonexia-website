"use client";

import { useEffect, useState } from "react";

// "In this article" list. The part you are reading is highlighted.
export function Contents({ parts }: { parts: { id: string; label: string }[] }) {
  const [active, setActive] = useState(parts[0].id);
  useEffect(() => {
    const onScroll = () => {
      const passed = parts.filter(({ id }) => document.getElementById(id)!.getBoundingClientRect().top < 200);
      setActive((passed.at(-1) ?? parts[0]).id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [parts]);

  return (
    <div className="flex flex-col gap-2">
      {parts.map((part, i) => (
        <a key={part.id} href={`#${part.id}`} aria-current={active === part.id ? "location" : undefined}
          className={`flex min-h-11 items-center gap-3 rounded-xl border px-4 text-sm transition hover:border-green ${active === part.id ? "border-lime bg-lime-tint font-semibold text-forest" : "border-deep/10 bg-white/75 text-body"}`}>
          <span className="w-4 text-[11px] text-muted">0{i + 1}</span>{part.label}
        </a>
      ))}
    </div>
  );
}
