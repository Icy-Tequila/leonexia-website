"use client";

import Link from "next/link";
import { useState } from "react";
import { categories, posts } from "@/data/posts";

const perPage = 3;
const month = (date: string) => new Date(date).toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }).toUpperCase();

export function PostList() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [page, setPage] = useState(1);
  const matching = posts.filter((post) => category === "All" || post.category === category);
  const pages = Math.max(1, Math.ceil(matching.length / perPage));
  const pageButton = "flex size-11 cursor-pointer items-center justify-center rounded-full text-sm font-medium disabled:cursor-default disabled:opacity-35";

  return (
    <>
      <div className="flex flex-col gap-[18px] lg:flex-row lg:items-center lg:justify-between">
        <h2 className="font-display text-[40px] leading-[1.02] font-light tracking-[-0.03em]">Latest articles</h2>
        <div role="group" aria-label="Categories" className="flex gap-2 max-md:-mx-6 max-md:overflow-x-auto max-md:px-6 max-md:[scrollbar-width:none] md:flex-wrap md:gap-2.5">
          {categories.map((name) => (
            <button key={name} type="button" aria-pressed={category === name} onClick={() => { setCategory(name); setPage(1); }}
              className={`h-11 shrink-0 cursor-pointer rounded-full border px-[18px] text-[13.5px] whitespace-nowrap md:px-5 md:text-sm font-medium ${category === name ? "border-green bg-green text-white" : "border-deep/15 bg-white text-body"}`}>
              {name}
            </button>
          ))}
        </div>
      </div>

      <p aria-hidden="true" className="mt-3.5 text-[13px] text-muted lg:hidden">{matching.length} articles</p>

      <ul className="mt-4 lg:mt-8">
        {matching.slice((page - 1) * perPage, page * perPage).map((post) => {
          const ready = Boolean(post.sections);
          const row = (
            <>
              <div className="shrink-0 max-md:hidden md:w-[90px]">
                <p className="text-[13px] font-semibold tracking-[0.14em] text-muted">{month(post.date)}</p>
                <span className="my-2.5 block h-px w-4 bg-lime" />
                <p className="font-display text-[40px]">{post.date.slice(8)}</p>
              </div>
              <span aria-hidden="true" className="flex h-[200px] shrink-0 items-center justify-center rounded-[22px] bg-[#e4ece7] md:rounded-3xl text-[13px] text-body md:h-[200px] md:w-[260px] lg:h-[240px] lg:w-[380px]">Image coming soon</span>
              <div className="flex flex-1 flex-col">
                <p className="mb-2.5 text-xs font-medium tracking-[0.08em] text-muted uppercase md:hidden">{month(post.date)} {post.date.slice(8)} · {post.category} · {post.minutes} min read · Sample</p>
                <h3 className="font-display text-[22px] leading-snug tracking-[-0.02em] lg:text-[26px]">{post.title}</h3>
                <p className="mt-2.5 text-[13px] font-medium text-muted max-md:hidden">{post.category} · {post.minutes} min read · Sample</p>
                <p className="mt-2.5 mb-3.5 text-sm md:mt-4 md:mb-5 md:text-[15px] leading-relaxed text-body">{post.summary}</p>
                <p className={`mt-auto text-right text-sm md:border-t md:border-deep/10 md:pt-4 md:text-left font-semibold ${ready ? "text-green" : "text-muted"}`}>{ready ? "Read article →" : "Coming soon"}</p>
              </div>
            </>
          );
          const rowClass = "flex flex-col gap-4 border-t border-deep/10 pt-6 pb-7 md:flex-row md:py-10 md:gap-8 lg:gap-12";
          return <li key={post.slug}>{ready ? <Link href={`/blog/${post.slug}/`} className={rowClass}>{row}</Link> : <div className={rowClass}>{row}</div>}</li>;
        })}
      </ul>

      <nav aria-label="Pages" className="flex flex-wrap items-center justify-center gap-4 border-t border-deep/10 pt-6 lg:justify-between lg:pt-8">
        <p role="status" className="text-[13px] text-muted max-lg:sr-only">{matching.length} articles</p>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => setPage(page - 1)} className={`${pageButton} border border-deep/15 bg-white`}>‹</button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button key={n} type="button" aria-current={n === page ? "page" : undefined} onClick={() => setPage(n)} className={`${pageButton} ${n === page ? "bg-green text-white" : "text-body"}`}>{n}</button>
          ))}
          <button type="button" aria-label="Next page" disabled={page === pages} onClick={() => setPage(page + 1)} className={`${pageButton} border border-deep/15 bg-white`}>›</button>
        </div>
      </nav>
    </>
  );
}
