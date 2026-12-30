"use client";
import { useState } from "react";
import { Card, Chip, Demo, Row, Title, peso } from "./ui";

const prices = [4_000_000, 6_000_000, 8_000_000, 10_000_000];
const downs = [0.1, 0.2, 0.3, 0.4];
const terms = [10, 15, 20, 30];
const millions = (n: number) => `₱${(n / 1_000_000).toFixed(2)}M`;

export function RealEstateDemo() {
  const [price, setPrice] = useState(1);
  const [down, setDown] = useState(1);
  const [term, setTerm] = useState(2);

  // Standard monthly loan payment at 7% a year (sample rate).
  const downPayment = prices[price] * downs[down];
  const loan = prices[price] - downPayment;
  const months = terms[term] * 12;
  const rate = 0.07 / 12;
  const monthly = (loan * rate) / (1 - Math.pow(1 + rate, -months));
  const interest = monthly * months - loan;

  const rows = [
    { label: "Price", options: prices.map((p) => `₱${p / 1_000_000}M`), value: price, set: setPrice },
    { label: "Down", options: downs.map((d) => `${d * 100}%`), value: down, set: setDown },
    { label: "Term", options: terms.map((t) => `${t} yrs`), value: term, set: setTerm },
  ];

  return (
    <Demo>
      <Card className="h-[178px]" tryTag>
        <Title name="Casa Verde Realty" sub="Mortgage calculator" />
        <span className="mt-2.5 text-[11px] text-muted">Estimated monthly payment</span>
        <div className="flex items-baseline gap-1.5">
          <span className="text-[28px] leading-tight font-semibold">{peso(monthly)}</span>
          <span className="text-[11.5px] text-muted">/ month</span>
        </div>
        <span className="text-[11px] text-muted">{millions(prices[price])} property · {terms[term]} years at 7.0%</span>
        <div className="mt-auto flex h-[7px] overflow-hidden rounded bg-lime">
          <span className="bg-green transition-[width]" style={{ width: `${(100 * loan) / (loan + interest)}%` }} />
        </div>
        <div className="mt-1.5 flex justify-between text-[11px] text-muted">
          <span>Principal {millions(loan)}</span>
          <span>Interest {millions(interest)}</span>
        </div>
      </Card>
      <Card>
        <span className="text-[12.5px] font-semibold">Your numbers</span>
        {rows.map((row) => (
          <div key={row.label} className="mt-2 flex items-center gap-1.5">
            <span className="w-12 text-[11.5px] text-muted">{row.label}</span>
            {row.options.map((o, i) => <Chip key={o} tone="lime" on={i === row.value} onClick={() => row.set(i)} className="h-[30px] flex-1 rounded-[9px]">{o}</Chip>)}
          </div>
        ))}
        <div className="mt-auto">
          <Row label="Down payment" value={peso(downPayment)} />
          <Row label="Loan amount" value={peso(loan)} />
        </div>
      </Card>
    </Demo>
  );
}
