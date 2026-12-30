"use client";
import { useState } from "react";
import { Button } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import { proposalHref } from "@/data/site";
import { Eyebrow } from "./Eyebrow";

const commitments = [
  { title: "Honest Scope", text: "Clear quotes and plain answers, even when the answer is \"you don't need that yet.\"", icon: "M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6zM9 12l2 2 4-4" },
  { title: "Clear Updates", text: "You work with the people building your product and see progress every week.", icon: "M4 5.5h16v10.5H9.5L4 20zM8 10h8M8 13h5" },
  { title: "Real Ownership", text: "From first plan to support after launch, we own everything we make for you.", icon: "M6 21V4M6 5h11l-2 4 2 4H6" },
  { title: "Built Around You", text: "Systems designed around how your business actually works, not the other way around.", icon: "M4 7h10M18 7h2M4 17h2M10 17h10M14 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M6 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0" },
];

// A wheel of 12 cards, 30 degrees apart (the four commitments, three times round).
const STEP = 30;
const RADIUS = 540;
const around = (angle: number) => ((((angle + 180) % 360) + 360) % 360) - 180;
const arrow = "flex size-11 cursor-pointer items-center justify-center rounded-full";

export function HowWeWork() {
  const [turn, setTurn] = useState(0);

  return (
    <section className="grid-bg">
      <ul className="sr-only">
        {commitments.map((c) => <li key={c.title}>{c.title}: {c.text}</li>)}
      </ul>
      <div className="relative h-[834px]">
        <div aria-hidden="true" className="absolute top-40 left-1/2 size-[1080px] -translate-x-1/2 rounded-full border border-green/16 [mask-image:linear-gradient(180deg,#000,#000_30%,transparent_75%)]" />

        <div className="relative z-20 flex flex-col items-center px-6 pt-[450px] text-center lg:pt-[470px]">
          <Eyebrow>How We Solve It</Eyebrow>
          <SectionHeading line1="How we work" line2="with every client" className="mt-3.5 text-[40px] lg:text-[52px]" />
          <p className="mt-4 max-w-[400px] text-sm leading-relaxed text-body">
            Four commitments we bring to every project, from the first conversation to support after launch.
          </p>
          <div className="mt-6 flex items-center gap-3.5">
            <button type="button" aria-label="Previous card" className={`${arrow} border border-deep/12 bg-white/80 text-green`} onClick={() => setTurn(turn + STEP)}>←</button>
            <Button href={proposalHref}>Request a Proposal</Button>
            <button type="button" aria-label="Next card" className={`${arrow} bg-green text-white`} onClick={() => setTurn(turn - STEP)}>→</button>
          </div>
        </div>

        <div aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => {
            const card = commitments[i % 4];
            const angle = around(i * STEP + turn);
            const away = Math.abs(angle);
            const rad = (angle * Math.PI) / 180;
            return (
              <button key={i} type="button" tabIndex={-1} onClick={() => setTurn(turn - angle)}
                className="glass absolute top-[575px] left-[calc(50%-105px)] z-10 flex h-[250px] w-[210px] cursor-pointer flex-col rounded-[28px] p-5 text-left transition duration-500"
                style={{
                  transform: `translate(${(RADIUS * Math.sin(rad)).toFixed(1)}px, ${(-RADIUS * Math.cos(rad)).toFixed(1)}px) rotate(${angle * 0.4}deg) scale(${away < 15 ? 1.06 : 1})`,
                  opacity: Math.max(0, Math.min(1, (50 - away) / 15)),
                  pointerEvents: away > 40 ? "none" : "auto",
                }}>
                <span className="flex items-start justify-between">
                  <span className="flex size-[38px] items-center justify-center rounded-[11px] border border-green/28 bg-green/8 text-green"><Icon path={card.icon} /></span>
                  <span className="bg-linear-to-r from-ink to-[#8e9a94] bg-clip-text font-display text-[40px] leading-none font-light text-transparent">0{(i % 4) + 1}</span>
                </span>
                <span className="mt-6 font-display text-lg leading-tight">{card.title}</span>
                <span className="mt-2 text-[12.5px] leading-normal text-muted">{card.text}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
