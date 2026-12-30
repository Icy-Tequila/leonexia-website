"use client";
import { useState } from "react";
import { ActionButton, Card, Chip, Choice, Demo, Done, Label, Row, TextButton, Title, dayAt, peso } from "./ui";

const doctors = [
  { name: "Dr. Ana Reyes", short: "Dr. Reyes", initials: "AR", field: "General Medicine", fee: 600 },
  { name: "Dr. Marco Dizon", short: "Dr. Dizon", initials: "MD", field: "Pediatrics", fee: 800 },
  { name: "Dr. Liza Tan", short: "Dr. Tan", initials: "LT", field: "Dermatology", fee: 1000 },
];
const times = ["9:00 AM", "10:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM"];
const visits = ["In clinic", "Video call"];

export function HealthcareDemo() {
  const [view, setView] = useState<"pick" | "confirm" | "done">("pick");
  const [doc, setDoc] = useState(0);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<number | null>(null);
  const [visit, setVisit] = useState(0);
  const [booked, setBooked] = useState<{ key: string; name: string; when: string }[]>([]);

  // Some slots are pretend "taken", plus anything you book yourself.
  const taken = (d: number, dd: number, t: number) => (d * 5 + dd * 3 + t * 7) % 4 === 0 || booked.some((b) => b.key === `${d}|${dd}|${t}`);
  const doctor = doctors[doc];
  const ready = slot !== null && !taken(doc, day, slot);
  const when = ready ? `${dayAt(day + 1).label} · ${times[slot]}` : "";

  return (
    <Demo>
      <Card className="h-[178px]" tryTag>
        <Title name="Santos Family Clinic" sub="Quezon City" />
        {view === "pick" && (
          <>
            <div className="mt-2 flex gap-1.5">
              {doctors.map((d, i) => (
                <Chip key={d.short} tone="solid" on={i === doc} onClick={() => { setDoc(i); setSlot(null); }}>{d.short}</Chip>
              ))}
            </div>
            <div className="flex flex-1 items-center gap-3">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-lime-tint text-xl font-semibold text-forest">{doctor.initials}</span>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-[15px] font-semibold">{doctor.name}</span>
                <span className="text-[11px] text-muted">{doctor.field}</span>
              </div>
              <span className="text-lg font-semibold">{peso(doctor.fee)}</span>
            </div>
          </>
        )}
        {view === "confirm" && (
          <div className="mt-2 flex flex-col gap-2">
            <div className="flex justify-between">
              <span className="text-[12.5px] font-semibold">Appointment</span>
              <TextButton onClick={() => setView("pick")}>Change</TextButton>
            </div>
            <div className="rounded-xl border border-deep/8 bg-white/60 px-3 py-2.5">
              <div className="text-[12.5px] font-semibold">{doctor.name}</div>
              <div className="text-[11px] text-muted">{when} · {visits[visit]}</div>
            </div>
          </div>
        )}
        {view === "done" && <Done title="Appointment booked" note={`${doctor.name} · ${when || booked[0]?.when}`} />}
      </Card>
      <Card>
        {view === "pick" && (
          <>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4].map((offset, i) => {
                const d = dayAt(offset);
                return (
                  <Chip key={offset} tone="lime" on={i === day} onClick={() => { setDay(i); setSlot(null); }} className="flex h-[38px] flex-1 flex-col items-center justify-center rounded-[11px] leading-tight">
                    <span className="text-[10px]">{d.weekday}</span>
                    <span className="text-[13px] font-semibold">{d.date}</span>
                  </Chip>
                );
              })}
            </div>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {times.map((t, i) => (
                <Chip key={t} tone="lime" on={slot === i} disabled={taken(doc, day, i)} onClick={() => setSlot(i)} className="h-7 rounded-[9px]">{t}</Chip>
              ))}
            </div>
            <ActionButton className="mt-auto" disabled={!ready} onClick={() => setView("confirm")}>{ready ? `Continue · ${times[slot]}` : "Pick a time"}</ActionButton>
          </>
        )}
        {view === "confirm" && (
          <>
            <Label>Visit type</Label>
            <div className="mt-2 flex gap-2">
              {visits.map((v, i) => <Choice key={v} label={v} on={i === visit} onClick={() => setVisit(i)} />)}
            </div>
            <div className="mt-3.5"><Row label="Consultation fee, pay at the clinic" value={peso(doctor.fee)} big /></div>
            <ActionButton className="mt-auto" onClick={() => {
              setBooked([{ key: `${doc}|${day}|${slot}`, name: doctor.name, when }, ...booked]);
              setView("done");
            }}>Confirm booking</ActionButton>
          </>
        )}
        {view === "done" && (
          <>
            <span className="text-[12.5px] font-semibold">Upcoming appointments</span>
            <div className="mt-1.5 flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto">
              {booked.map((b) => (
                <div key={b.key} className="shrink-0 rounded-[11px] border border-deep/8 bg-white/60 px-2.5 py-1.5">
                  <div className="text-xs font-semibold">{b.name}</div>
                  <div className="text-[10.5px] text-muted">{b.when}</div>
                </div>
              ))}
            </div>
            <ActionButton className="mt-2" onClick={() => { setSlot(null); setVisit(0); setView("pick"); }}>Book another</ActionButton>
          </>
        )}
      </Card>
    </Demo>
  );
}
