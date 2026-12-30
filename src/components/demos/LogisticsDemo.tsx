"use client";
import { useState } from "react";
import { ActionButton, Card, Chip, Choice, Demo, Done, Label, Row, TextButton, Title, dayAt, peso } from "./ui";

const cars = [
  { kind: "Sedan", name: "Toyota Vios", note: "4 seats · Automatic", rate: 1800, fleet: 5 },
  { kind: "SUV", name: "Toyota Fortuner", note: "7 seats · Diesel", rate: 3500, fleet: 4 },
  { kind: "Van", name: "Toyota Hiace", note: "12 seats · With driver", rate: 4800, fleet: 3 },
];
const lengths = [1, 2, 3, 5, 7];
const payments = ["GCash", "Maya", "Card"];

export function LogisticsDemo() {
  const [view, setView] = useState<"pick" | "confirm" | "done">("pick");
  const [car, setCar] = useState(0);
  const [day, setDay] = useState(0);
  const [len, setLen] = useState(1);
  const [pay, setPay] = useState(0);
  const [left, setLeft] = useState([5, 3, 2]);

  const c = cars[car];
  const days = lengths[len];
  const total = c.rate * days;
  const deposit = total * 0.3;
  const range = `${dayAt(day + 1).label} → ${dayAt(day + 1 + days).label}`;

  return (
    <Demo>
      <Card className="h-[178px]" tryTag>
        <Title name="Biyahe Car Rentals" sub="Quezon City" />
        {view === "pick" && (
          <>
            <div className="mt-2 flex gap-1.5">
              {cars.map((x, i) => <Chip key={x.kind} tone="solid" on={i === car} onClick={() => setCar(i)}>{x.kind}</Chip>)}
            </div>
            <div className="flex flex-1 items-center gap-3">
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-sm font-semibold">{c.name}</span>
                <span className="text-[11px] text-muted">{c.note}</span>
                <span className="text-[11px] text-green">{left[car] ? `${left[car]} available` : "Fully booked"}</span>
              </div>
              <div className="text-right">
                <div className="text-[10.5px] text-muted">Per day</div>
                <div className="text-lg font-semibold">{peso(c.rate)}</div>
              </div>
            </div>
          </>
        )}
        {view === "confirm" && (
          <div className="mt-2 flex flex-col gap-1.5">
            <div className="flex justify-between">
              <span className="text-[12.5px] font-semibold">Reservation</span>
              <TextButton onClick={() => setView("pick")}>Change</TextButton>
            </div>
            <div className="rounded-xl border border-deep/8 bg-white/60 px-3 py-2">
              <div className="text-[12.5px] font-semibold">{c.name}</div>
              <div className="text-[11px] text-muted">{range}</div>
            </div>
            <Row label={`${peso(c.rate)} × ${days} day(s)`} value={peso(total)} />
          </div>
        )}
        {view === "done" && <Done title="Car reserved" note={`${c.name} · ${range}`} />}
      </Card>
      <Card>
        {view === "pick" && (
          <>
            <Label>Pick-up date</Label>
            <div className="mt-1 flex gap-1.5">
              {[1, 2, 3, 4].map((offset, i) => {
                const d = dayAt(offset);
                return (
                  <Chip key={offset} tone="lime" on={i === day} onClick={() => setDay(i)} className="flex h-9 flex-1 flex-col items-center justify-center rounded-[11px] leading-tight">
                    <span className="text-[10px]">{d.weekday}</span>
                    <span className="text-[13px] font-semibold">{d.date}</span>
                  </Chip>
                );
              })}
            </div>
            <span className="mt-2"><Label>Rental length</Label></span>
            <div className="mt-1 flex gap-1.5">
              {lengths.map((n, i) => <Chip key={n} tone="lime" on={i === len} onClick={() => setLen(i)} className="h-[26px] flex-1 rounded-[9px]">{n} {n === 1 ? "day" : "days"}</Chip>)}
            </div>
            <ActionButton className="mt-auto !h-8" disabled={!left[car]} onClick={() => setView("confirm")}>
              {left[car] ? `Continue · ${peso(total)} total` : "Not available"}
            </ActionButton>
          </>
        )}
        {view === "confirm" && (
          <>
            <Label>Pay deposit with</Label>
            <div className="mt-1.5 flex gap-2">
              {payments.map((p, i) => <Choice key={p} label={p} on={i === pay} onClick={() => setPay(i)} />)}
            </div>
            <div className="mt-4"><Row label="Deposit due now (30%)" value={peso(deposit)} big /></div>
            <ActionButton className="mt-auto" onClick={() => { setLeft(left.map((n, i) => (i === car ? n - 1 : n))); setView("done"); }}>
              Pay deposit · {peso(deposit)}
            </ActionButton>
          </>
        )}
        {view === "done" && (
          <>
            <span className="text-[12.5px] font-semibold">Fleet availability</span>
            <div className="mt-2 flex flex-1 flex-col gap-2">
              {cars.map((x, i) => (
                <div key={x.name} className="flex items-center gap-2.5 text-xs">
                  <span className="flex-1 font-semibold">{x.name}</span>
                  <span className="h-[5px] w-14 overflow-hidden rounded bg-deep/8"><span className="block h-full bg-lime" style={{ width: `${(100 * left[i]) / x.fleet}%` }} /></span>
                  <span className="w-11 text-right">{left[i]} left</span>
                </div>
              ))}
            </div>
            <ActionButton onClick={() => setView("pick")}>Book another</ActionButton>
          </>
        )}
      </Card>
    </Demo>
  );
}
