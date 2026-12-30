"use client";
import { useEffect, useState } from "react";
import { ActionButton, Card, Demo, Title } from "./ui";

const names = ["Line 1 · Filling", "Line 2 · Labeling", "Line 3 · Packing"];
const rates = [6, 4, 5];
const TARGET = 20000;

export function ManufacturingDemo() {
  const [on, setOn] = useState([true, true, true]);
  const [units, setUnits] = useState(18240);
  const [defects, setDefects] = useState(73);
  const running = on.filter(Boolean).length;

  useEffect(() => {
    const add = rates.reduce((n, r, i) => n + (on[i] ? r : 0), 0);
    // No self-running counter for people who ask for less motion.
    if (!add || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setUnits((u) => Math.min(TARGET, u + add)), 800);
    return () => clearInterval(timer);
  }, [on]);

  return (
    <Demo>
      <Card className="h-[178px]" tryTag>
        <Title name="Calamba Packaging Plant" sub="Laguna · Production tracker" />
        <span className="mt-2.5 text-[11px] text-muted">Units produced today</span>
        <div className="flex items-baseline gap-2">
          <span className="text-[28px] leading-tight font-semibold">{units.toLocaleString("en-US")}</span>
          <span className="text-[11.5px] text-muted">of 20,000 target</span>
        </div>
        <div className="mt-1.5 h-[7px] overflow-hidden rounded bg-deep/8">
          <div className="h-full bg-lime transition-[width]" style={{ width: `${(100 * units) / TARGET}%` }} />
        </div>
        <div className="mt-auto flex justify-between text-xs font-semibold">
          <span className="text-green">{units >= TARGET ? "Daily target reached" : running ? `${running} of 3 lines running` : "All lines paused"}</span>
          <span>Defects {((100 * defects) / units).toFixed(2)}%</span>
        </div>
      </Card>
      <Card>
        <span className="text-[12.5px] font-semibold">Production lines</span>
        <div className="mt-2 flex flex-col gap-1.5">
          {names.map((name, i) => (
            <button key={name} type="button" role="switch" aria-checked={on[i]} onClick={() => setOn(on.map((v, j) => (j === i ? !v : v)))}
              className={`flex h-8 cursor-pointer items-center gap-2.5 rounded-[10px] border px-3 text-left text-xs font-medium ${on[i] ? "border-green/30 bg-mint" : "border-deep/8 bg-white/60"}`}>
              <span className={`size-[7px] rounded-full ${on[i] ? "bg-lime" : "bg-[#b7c4bd]"}`} />
              <span className="flex-1">{name}</span>
              <span className="text-[11px] text-muted">{on[i] ? `${rates[i]} pcs/s` : "Paused"}</span>
              <span className={`relative h-[18px] w-[30px] rounded-full transition-colors ${on[i] ? "bg-green" : "bg-[#b7c4bd]"}`}>
                <span className={`absolute top-0.5 size-3.5 rounded-full bg-white transition-all ${on[i] ? "left-3.5" : "left-0.5"}`} />
              </span>
            </button>
          ))}
        </div>
        <ActionButton className="mt-auto !h-8" onClick={() => setDefects(defects + 1)}>Log a defect</ActionButton>
      </Card>
    </Demo>
  );
}
