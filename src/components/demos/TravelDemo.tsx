"use client";
import { useState } from "react";
import { Card, Check, Chip, Demo, Title, peso } from "./ui";

const activities = [
  { name: "Sunrise kayaking", time: "6:00 AM", price: 900 },
  { name: "Island hopping tour A", time: "9:00 AM", price: 1800 },
  { name: "Beach seafood lunch", time: "12:30 PM", price: 650 },
  { name: "Snorkeling at Shimizu", time: "2:00 PM", price: 1200 },
  { name: "Sunset boat ride", time: "5:00 PM", price: 1500 },
];
const BUDGET = 6000;

export function TravelDemo() {
  const [day, setDay] = useState(0);
  const [plan, setPlan] = useState([[1, 2], [0], []] as number[][]);
  const total = plan.flat().reduce((n, i) => n + activities[i].price, 0);
  const over = total > BUDGET;
  const toggle = (id: number) =>
    setPlan(plan.map((list, d) => (d !== day ? list : list.includes(id) ? list.filter((x) => x !== id) : [...list, id].sort((a, b) => a - b))));

  return (
    <Demo>
      <Card className="h-[178px]" tryTag>
        <Title name="Pulo Travel & Tours" sub="El Nido, Palawan · 3-day itinerary" />
        <div className="mt-2 flex gap-1.5">
          {plan.map((_, i) => <Chip key={i} tone="solid" on={i === day} onClick={() => setDay(i)}>Day {i + 1}</Chip>)}
        </div>
        <div className="mt-1.5 min-h-0 flex-1 overflow-y-auto">
          {plan[day].length === 0 && <p className="py-3 text-center text-xs text-muted">Nothing planned for this day yet. Add activities below.</p>}
          {plan[day].map((id) => (
            <div key={id} className="flex h-[26px] items-center gap-2.5">
              <span className="w-14 text-[11px] text-muted">{activities[id].time}</span>
              <span className="size-[7px] rounded-full bg-lime" />
              <span className="flex-1 truncate text-xs font-medium">{activities[id].name}</span>
              <button type="button" aria-label={`Remove ${activities[id].name}`} className="size-5 cursor-pointer text-muted" onClick={() => toggle(id)}>×</button>
            </div>
          ))}
        </div>
      </Card>
      <Card>
        <div className="flex justify-between">
          <span className="text-[12.5px] font-semibold">Add to Day {day + 1}</span>
          <span className={`text-[11px] font-medium ${over ? "text-[#8a5a00]" : "text-muted"}`}>
            {over ? `${peso(total - BUDGET)} over ${peso(BUDGET)}` : `${peso(total)} of ${peso(BUDGET)}`}
          </span>
        </div>
        <div className="mt-1.5 h-[5px] shrink-0 overflow-hidden rounded bg-deep/8">
          <div className={`h-full transition-[width] ${over ? "bg-[#e8c66a]" : "bg-lime"}`} style={{ width: `${Math.min(100, (100 * total) / BUDGET)}%` }} />
        </div>
        <div className="mt-2 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto">
          {activities.map((a, id) => {
            const on = plan[day].includes(id);
            return (
              <button key={a.name} type="button" role="checkbox" aria-checked={on} onClick={() => toggle(id)}
                className={`flex h-8 shrink-0 cursor-pointer items-center gap-2.5 rounded-[10px] border px-3 text-left ${on ? "border-lime bg-lime-tint" : "border-deep/8 bg-white/60"}`}>
                <span className={`flex size-4 items-center justify-center rounded-full border-[1.5px] text-white ${on ? "border-green bg-green" : "border-[#b7c4bd] bg-white"}`}>{on && <Check size={10} />}</span>
                <span className="flex min-w-0 flex-1 flex-col leading-tight">
                  <span className="truncate text-xs font-medium">{a.name}</span>
                  <span className="text-[10px] text-muted">{a.time}</span>
                </span>
                <span className="text-[11.5px] text-muted">{peso(a.price)}</span>
              </button>
            );
          })}
        </div>
      </Card>
    </Demo>
  );
}
