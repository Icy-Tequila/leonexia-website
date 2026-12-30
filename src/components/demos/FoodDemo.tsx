"use client";
import { useEffect, useState } from "react";
import { ActionButton, Card, Chip, Demo, Label, Row, TextButton, Title, peso } from "./ui";

const menu = [
  { short: "Sinigang", name: "Sinigang na Baboy", note: "Pork in tamarind broth with vegetables, served with rice", price: 285 },
  { short: "Adobo", name: "Chicken Adobo", note: "Soy and vinegar braise, garlic rice on the side", price: 245 },
  { short: "Halo-halo", name: "Halo-halo", note: "Shaved ice, sweet beans, leche flan and ube", price: 130 },
];
const stages = ["Received", "Preparing", "Ready"];

export function FoodDemo() {
  const [view, setView] = useState<"menu" | "order" | "kitchen">("menu");
  const [item, setItem] = useState(0);
  const [table, setTable] = useState(3);
  const [cart, setCart] = useState([0, 0, 0]);
  const [stage, setStage] = useState(0);

  // The pretend kitchen moves the order along every few seconds.
  useEffect(() => {
    if (view !== "kitchen" || stage >= 2) return;
    const timer = setTimeout(() => setStage(stage + 1), 2500);
    return () => clearTimeout(timer);
  }, [view, stage]);

  const count = cart.reduce((a, b) => a + b, 0);
  const subtotal = cart.reduce((n, qty, i) => n + qty * menu[i].price, 0);
  const service = subtotal * 0.1;
  const change = (i: number, by: number) => setCart(cart.map((q, j) => (j === i ? Math.max(0, q + by) : q)));

  return (
    <Demo>
      <Card className="h-[178px]" tryTag>
        <Title name="Lutong Bahay Kitchen" sub={`Table ${table} · Restaurant POS`} />
        {view === "menu" && (
          <>
            <div className="mt-2 flex gap-1.5">
              {menu.map((m, i) => <Chip key={m.short} tone="solid" on={i === item} onClick={() => setItem(i)}>{m.short}</Chip>)}
            </div>
            <div className="flex flex-1 items-center gap-3">
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-[13.5px] font-semibold">{menu[item].name}</span>
                <span className="text-[11px] leading-snug text-muted">{menu[item].note}</span>
              </div>
              <span className="text-lg font-semibold">{peso(menu[item].price)}</span>
            </div>
          </>
        )}
        {view === "order" && (
          <div className="mt-1 flex min-h-0 flex-1 flex-col">
            <div className="flex justify-between">
              <span className="text-[12.5px] font-semibold">Current order</span>
              <TextButton onClick={() => setView("menu")}>Add items</TextButton>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">
              {count === 0 && <p className="py-4 text-center text-xs text-muted">No items yet. Pick a dish and add it to the table.</p>}
              {menu.map((m, i) => cart[i] > 0 && (
                <div key={m.name} className="flex h-8 items-center gap-2 text-xs">
                  <span className="flex-1 truncate font-medium">{m.name}</span>
                  <button type="button" aria-label="Less" className="size-6 cursor-pointer" onClick={() => change(i, -1)}>−</button>
                  <span className="font-semibold">{cart[i]}</span>
                  <button type="button" aria-label="More" className="size-6 cursor-pointer" onClick={() => change(i, 1)}>+</button>
                  <span className="w-12 text-right text-muted">{peso(cart[i] * m.price)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {view === "kitchen" && (
          <div className="mt-2 flex flex-1 flex-col">
            <span className="text-[12.5px] font-semibold">Ticket #1043 · {count} item(s)</span>
            <div className="mt-2.5 flex gap-1.5">
              {stages.map((s, i) => (
                <div key={s} className="flex flex-1 flex-col gap-1.5">
                  <span className={`h-1.5 rounded-full ${i <= stage ? "bg-lime" : "bg-deep/8"}`} />
                  <span className={`text-[10.5px] ${i === stage ? "font-semibold" : "text-muted"}`}>{s}</span>
                </div>
              ))}
            </div>
            <span role="status" className="mt-auto text-[11.5px] text-muted">
              {stage === 2 ? "Order is ready at the pass. Bring it to the table." : stage === 1 ? "The kitchen is cooking this order now." : "The kitchen has the ticket and will start shortly."}
            </span>
          </div>
        )}
      </Card>
      <Card>
        {view === "menu" && (
          <>
            <Label>Table</Label>
            <div className="mt-2 flex flex-1 gap-2.5">
              <div className="grid flex-1 grid-cols-2 gap-2">
                {[1, 2, 3, 4].map((t) => <Chip key={t} tone="lime" on={t === table} onClick={() => setTable(t)} className="rounded-xl !text-[13px]">T{t}</Chip>)}
              </div>
              <div className="flex flex-1 flex-col gap-2">
                <ActionButton className="!h-auto flex-1" onClick={() => change(item, 1)}>Add to table<br />{peso(menu[item].price)}</ActionButton>
                <Chip on={false} onClick={() => setView("order")} className="flex-1 rounded-xl !text-[12.5px] text-green">
                  View order{count > 0 && <span className="ml-2 rounded-full bg-lime px-1.5 py-0.5 text-[11px] font-semibold">{count}</span>}
                </Chip>
              </div>
            </div>
          </>
        )}
        {view === "order" && (
          <>
            <Label>Table {table}</Label>
            <div className="mt-2 flex flex-col gap-1">
              <Row label="Subtotal" value={peso(subtotal)} />
              <Row label="Service charge (10%)" value={peso(service)} />
              <Row label="Total" value={peso(subtotal + service)} big />
            </div>
            <ActionButton className="mt-auto" disabled={count === 0} onClick={() => { setStage(0); setView("kitchen"); }}>Send to kitchen</ActionButton>
          </>
        )}
        {view === "kitchen" && (
          <>
            <span className="text-[12.5px] font-semibold">Kitchen tickets</span>
            <div className="mt-2 flex flex-col gap-1.5">
              {[[`#1043 · Table ${table}`, menu.filter((_, i) => cart[i]).map((m) => m.short).join(", "), stages[stage]], ["#1041 · Table 1", "Kare-kare, Lechon kawali", "Preparing"]].map(([title, sub, status]) => (
                <div key={title} className="flex h-9 items-center gap-2 rounded-[11px] border border-deep/8 bg-white/60 px-3">
                  <span className="flex min-w-0 flex-1 flex-col leading-tight">
                    <span className="text-xs font-semibold">{title}</span>
                    <span className="truncate text-[10.5px] text-muted">{sub}</span>
                  </span>
                  <span className="rounded-full bg-lime-tint px-2 py-0.5 text-[10px] font-semibold">{status}</span>
                </div>
              ))}
            </div>
            <ActionButton className="mt-auto !h-8" disabled={stage < 2} onClick={() => { setCart([0, 0, 0]); setView("menu"); }}>
              {stage === 2 ? "Mark as served" : "Waiting for the kitchen"}
            </ActionButton>
          </>
        )}
      </Card>
    </Demo>
  );
}
