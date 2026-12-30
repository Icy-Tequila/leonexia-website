"use client";
import { useState } from "react";
import { Card, Check, Demo, TextButton, Title } from "./ui";

// cost is in thousands of pesos
const tasks = [
  { name: "Site clearing", cost: 180 },
  { name: "Foundation pour", cost: 620 },
  { name: "Steel framing", cost: 540 },
  { name: "Electrical rough-in", cost: 360 },
  { name: "Roofing", cost: 480 },
];
const BUDGET = 2400;
const start = [true, true, false, false, false];
const money = (k: number) => (k >= 1000 ? `₱${(k / 1000).toFixed(2)}M` : `₱${k}K`);

export function ConstructionDemo() {
  const [done, setDone] = useState(start);
  const count = done.filter(Boolean).length;
  const spent = tasks.reduce((n, t, i) => n + (done[i] ? t.cost : 0), 0);
  const percent = Math.round((100 * count) / tasks.length);
  const used = Math.round((100 * spent) / BUDGET);
  const circle = 2 * Math.PI * 42;

  return (
    <Demo>
      <Card className="h-[178px]" tryTag>
        <Title name="Marikina Townhomes" sub="Phase 2 · Site manager" />
        <div className="mt-1.5 flex flex-1 items-center gap-4">
          <div className="relative size-[88px] shrink-0">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgb(14 43 37 / 0.08)" strokeWidth="9" />
              <circle cx="50" cy="50" r="42" fill="none" stroke="#1b6b34" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${(circle * percent) / 100} ${circle}`} transform="rotate(-90 50 50)" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-semibold">{percent}%</span>
              <span className="text-[10px] text-muted">complete</span>
            </div>
          </div>
          <div className="flex flex-1 flex-col">
            <span className="text-[11px] text-muted">Budget used</span>
            <span className="text-lg font-semibold">{money(spent)}</span>
            <span className="text-[11px] text-muted">of {money(BUDGET)} budget</span>
            <span className="mt-2 h-[7px] overflow-hidden rounded bg-deep/8"><span className="block h-full bg-lime transition-[width]" style={{ width: `${used}%` }} /></span>
            <span className="mt-1.5 text-[11px] font-medium text-green">
              {count === tasks.length ? `Phase complete · ${money(BUDGET - spent)} under budget` : `On track · ${used}% of budget used`}
            </span>
          </div>
        </div>
      </Card>
      <Card>
        <div className="flex justify-between">
          <span className="text-[12.5px] font-semibold">Site tasks</span>
          <span className="flex gap-3 text-[11px] text-muted">{count} of {tasks.length} done <TextButton onClick={() => setDone(start)}>Reset</TextButton></span>
        </div>
        <div className="mt-2 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto">
          {tasks.map((t, i) => (
            <button key={t.name} type="button" role="checkbox" aria-checked={done[i]} onClick={() => setDone(done.map((v, j) => (j === i ? !v : v)))}
              className={`flex h-[30px] shrink-0 cursor-pointer items-center gap-2.5 rounded-[10px] border px-3 text-left text-xs font-medium ${done[i] ? "border-green/30 bg-mint" : "border-deep/8 bg-white/60"}`}>
              <span className={`flex size-4 items-center justify-center rounded-[5px] border-[1.5px] text-white ${done[i] ? "border-green bg-green" : "border-[#b7c4bd] bg-white"}`}>{done[i] && <Check size={10} />}</span>
              <span className={`flex-1 ${done[i] ? "text-muted line-through" : ""}`}>{t.name}</span>
              <span className="text-[11px] text-muted">{money(t.cost)}</span>
            </button>
          ))}
        </div>
      </Card>
    </Demo>
  );
}
