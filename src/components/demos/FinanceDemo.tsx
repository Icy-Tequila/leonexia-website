"use client";
import { useState } from "react";
import { ActionButton, Card, Chip, Demo, Done, TextButton } from "./ui";

const money = (n: number) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2 });
const people = ["Skytech", "GreenFuel", "ZenMarket"];
const actions = [
  { label: "Transfer", d: "M21 3 10 14M21 3l-7 18-4-7-7-4z" },
  { label: "Withdraw", d: "M12 4v12M7 11l5 5 5-5M5 20h14" },
  { label: "Top Up", d: "M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 8v8M8 12h8" },
  { label: "More", d: "M6 12h.01M12 12h.01M18 12h.01" },
];

export function FinanceDemo() {
  const [view, setView] = useState<"home" | "transfer" | "done">("home");
  const [balance, setBalance] = useState(23105);
  const [outcome, setOutcome] = useState(3315);
  const [to, setTo] = useState(0);
  const [amount, setAmount] = useState(250);
  const [hint, setHint] = useState(false);
  const max = Math.floor(balance / 50) * 50;

  return (
    <Demo>
      <Card className="h-[196px]">
        {view === "home" && (
          <>
            <span className="text-xs text-muted">Total Balance</span>
            <span className="mt-1 text-3xl font-semibold">{money(balance)}</span>
            <div className="mt-auto grid grid-cols-4">
              {actions.map((a, i) => (
                <button key={a.label} type="button" className="flex cursor-pointer flex-col items-center gap-1.5 text-[11px]"
                  onClick={() => (i === 0 ? (setView("transfer"), setHint(false), setAmount(Math.min(250, max))) : setHint(true))}>
                  <span className={`flex size-10 items-center justify-center rounded-full border text-green ${i === 0 ? "border-green bg-mint" : "border-deep/8 bg-white/70"}`}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={a.d} /></svg>
                  </span>
                  {a.label}
                </button>
              ))}
            </div>
            <span role="status" className={`mt-2 text-center text-[11px] ${hint ? "text-green" : "text-muted"}`}>
              {hint ? "This sample only has Transfer. Give it a try." : "Tap Transfer to try the sample"}
            </span>
          </>
        )}
        {view === "transfer" && (
          <div className="flex flex-1 flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <TextButton onClick={() => setView("home")}>← Back</TextButton>
              <span className="text-[11px] text-muted">Available {money(balance)}</span>
            </div>
            <div className="flex gap-2">
              {people.map((name, i) => (
                <Chip key={name} on={i === to} onClick={() => setTo(i)} className="h-8 flex-1 rounded-full">{name}</Chip>
              ))}
            </div>
            <div className="flex h-10 items-center justify-between rounded-xl border border-deep/8 bg-white/60 px-1.5">
              <button type="button" aria-label="Decrease amount" className="size-7 cursor-pointer text-green" onClick={() => setAmount(Math.max(50, amount - 50))}>−</button>
              <span className="text-lg font-semibold">{money(amount)}</span>
              <button type="button" aria-label="Increase amount" className="size-7 cursor-pointer text-green" onClick={() => setAmount(Math.min(max, amount + 50))}>+</button>
            </div>
            <ActionButton className="mt-auto" disabled={amount <= 0 || amount > balance}
              onClick={() => { setBalance(balance - amount); setOutcome(outcome + amount); setView("done"); }}>
              Send {money(amount)}
            </ActionButton>
          </div>
        )}
        {view === "done" && (
          <>
            <Done title={`Sent ${money(amount)} to ${people[to]}`} note={`New balance ${money(balance)}`} />
            <TextButton onClick={() => setView("home")}>Back to overview</TextButton>
          </>
        )}
      </Card>
      <Card className="">
        <div className="flex justify-between">
          <span className="text-[13px] font-semibold">Overview</span>
          <span className="text-[11px] text-muted">Monthly</span>
        </div>
        <div className="mt-3 flex gap-2.5">
          {[["Income", money(26420)], ["Outcome", money(outcome)]].map(([label, value]) => (
            <div key={label} className="flex-1 rounded-xl border border-deep/8 bg-white/60 px-3 py-2.5">
              <div className="text-[11px] text-muted">{label}</div>
              <div className="mt-1 text-[15px] font-semibold">{value}</div>
            </div>
          ))}
        </div>
      </Card>
    </Demo>
  );
}
