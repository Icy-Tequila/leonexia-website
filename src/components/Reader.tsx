"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Socials } from "./Socials";

// The phone and tablet way of reading a long page (blog articles and case studies):
// topic chips that show one part at a time, a progress line, and a bottom bar that opens
// a panel with details and key points. On large screens all of this is hidden.
// To make a block belong to a part, give it data-read="the part's id".

type Part = { id: string; label: string };
type State = {
  parts: Part[];
  current: string; // "" means show everything
  seen: string[];
  pick: (id: string) => void;
  anchor: React.RefObject<HTMLDivElement | null>;
};

const ReaderContext = createContext<State | null>(null);
const useReader = () => useContext(ReaderContext)!;

export function Reader({ parts, children }: { parts: Part[]; children: React.ReactNode }) {
  const [current, setCurrent] = useState("");
  const [seen, setSeen] = useState<string[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const anchor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    root.current!.querySelectorAll<HTMLElement>("[data-read]").forEach((block) => {
      block.classList.toggle("max-lg:hidden", current !== "" && block.dataset.read !== current);
    });
  }, [current]);

  const pick = (id: string) => {
    setCurrent(id);
    if (id && !seen.includes(id)) setSeen([...seen, id]);
    // Wait for the page to redraw, then jump to the start of the part.
    setTimeout(() => {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      anchor.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    }, 30);
  };

  return (
    <ReaderContext.Provider value={{ parts, current, seen, pick, anchor }}>
      <div ref={root}>{children}</div>
    </ReaderContext.Provider>
  );
}

// The row of chips that stays at the top while you read.
export function ReaderBar({ label }: { label: string }) {
  const { parts, current, seen, pick, anchor } = useReader();
  return (
    <>
      <div ref={anchor} />
      <div className="sticky top-0 z-20 border-b border-deep/10 bg-paper/90 backdrop-blur-xl lg:hidden">
        <div role="group" aria-label={label} className="flex gap-2 overflow-x-auto px-6 py-3 [scrollbar-width:none]">
          {[{ id: "", label: "All" }, ...parts].map((part) => (
            <button key={part.id} type="button" aria-pressed={current === part.id} onClick={() => pick(part.id)}
              // Slide a half-hidden chip fully into the row when you Tab to it.
              onFocus={(e) => e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" })}
              className={`h-10 shrink-0 cursor-pointer rounded-full border px-4 text-[13px] ${current === part.id ? "border-lime bg-lime-tint font-semibold text-forest" : "border-deep/10 bg-white text-body"}`}>
              {part.label}
              {seen.includes(part.id) && <span aria-hidden="true" className="ml-1.5 text-green">✓</span>}
            </button>
          ))}
        </div>
        <div aria-hidden="true" className="h-[3px] bg-deep/5">
          <div className="h-full bg-lime transition-[width] duration-500" style={{ width: `${(seen.length / parts.length) * 100}%` }} />
        </div>
      </div>
    </>
  );
}

// "Back" and "Next" under a single part.
export function ReaderNav() {
  const { parts, current, pick } = useReader();
  const i = parts.findIndex((part) => part.id === current);
  if (i < 0) return null;
  const button = "min-h-[50px] flex-1 cursor-pointer rounded-tr-2xl rounded-bl-2xl px-3.5 text-sm font-medium";
  return (
    <div className="mx-auto flex w-full max-w-[708px] gap-2.5 px-6 pt-8 lg:hidden">
      <button type="button" onClick={() => pick(parts[i - 1]?.id ?? "")} className={`${button} border border-deep/15 bg-white`}>
        {i > 0 ? `Back: ${parts[i - 1].label}` : "Show all"}
      </button>
      <button type="button" onClick={() => pick(parts[i + 1]?.id ?? "")} className={`${button} bg-linear-135 from-green to-forest text-white`}>
        {i < parts.length - 1 ? `Next: ${parts[i + 1].label}` : "Show all"}
      </button>
    </div>
  );
}

// The bottom bar and the panel it opens.
export function ReaderDock({
  details,
  pointsName,
  pointsHint,
  points,
  social = false,
}: {
  details: string[][];
  pointsName: string;
  pointsHint: string;
  points: { figure?: string; text: string; part: string }[];
  social?: boolean;
}) {
  const { seen, pick } = useReader();
  const [tab, setTab] = useState<"details" | "points">("details");
  const dialog = useRef<HTMLDialogElement>(null);

  const open = (next: typeof tab) => {
    setTab(next);
    dialog.current!.showModal();
    dialog.current!.focus(); // otherwise the browser rings the first button
  };
  const close = () => dialog.current!.close();
  const tabClass = (name: typeof tab) =>
    `h-10 flex-1 cursor-pointer rounded-full text-[13px] font-medium ${tab === name ? "bg-white text-forest shadow-sm" : "text-muted"}`;

  return (
    <div data-dock className="lg:hidden">
      <div className="fixed inset-x-6 bottom-4 z-30 mx-auto flex max-w-[420px] gap-2 rounded-full border border-white/70 bg-white/85 p-2 shadow-[0_0_0_1px_rgba(14,43,37,0.08),0_20px_40px_-18px_rgba(14,43,37,0.45)] backdrop-blur-xl">
        <button type="button" onClick={() => open("details")} className="h-11 flex-1 cursor-pointer rounded-full bg-mint text-[13.5px] font-medium text-forest">Details</button>
        <button type="button" onClick={() => open("points")} className="h-11 flex-1 cursor-pointer rounded-full bg-linear-135 from-green to-forest text-[13.5px] font-medium text-white">{pointsName}</button>
      </div>

      {/* Tapping the shaded area outside the panel closes it. */}
      <dialog ref={dialog} tabIndex={-1} aria-label="More about this page" onClick={(e) => e.target === dialog.current && close()}
        className="mx-auto mt-auto mb-0 max-h-[78dvh] w-full max-w-[560px] rounded-t-[28px] bg-paper p-0 text-ink outline-none backdrop:bg-night/45">
        <div className="px-6 pt-3 pb-7">
          <div className="flex items-center gap-2.5">
            <div className="flex flex-1 gap-1 rounded-full bg-[#e9efeb] p-1">
              <button type="button" aria-pressed={tab === "details"} onClick={() => setTab("details")} className={tabClass("details")}>Details</button>
              <button type="button" aria-pressed={tab === "points"} onClick={() => setTab("points")} className={tabClass("points")}>{pointsName}</button>
            </div>
            <button type="button" aria-label="Close" onClick={close} className="flex size-11 cursor-pointer items-center justify-center text-xl text-deep">✕</button>
          </div>

          {tab === "details" ? (
            <div className="mt-4">
              <dl>
                {details.map(([term, value]) => (
                  <div key={term} className="flex justify-between gap-4 border-t border-deep/10 py-4">
                    <dt className="font-display text-[11px] font-medium tracking-[0.14em] text-muted uppercase">{term}</dt>
                    <dd className="text-right text-sm">{value}</dd>
                  </div>
                ))}
              </dl>
              {social && <div className="flex gap-2.5 border-t border-deep/10 pt-4"><Socials itemClass="border-deep/15 bg-white text-green" /></div>}
            </div>
          ) : (
            <div className="mt-4">
              <p className="mb-2.5 text-[13px] text-muted">{pointsHint}</p>
              {points.map((point, i) => (
                <button key={point.text} type="button" onClick={() => { close(); pick(point.part); }}
                  className="flex min-h-14 w-full cursor-pointer items-center gap-3 border-t border-deep/10 py-2.5 text-left text-body">
                  {point.figure ? (
                    <span className="w-20 shrink-0 font-display text-[26px] font-light text-forest">{point.figure}</span>
                  ) : (
                    <span className={`flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-forest ${seen.includes(point.part) ? "bg-lime" : "bg-lime-tint"}`}>
                      {seen.includes(point.part) ? "✓" : i + 1}
                    </span>
                  )}
                  <span className="flex-1 text-sm leading-normal">{point.text}</span>
                  <span aria-hidden="true" className="text-green">›</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
}
