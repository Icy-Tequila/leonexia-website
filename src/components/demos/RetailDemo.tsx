"use client";
import { useState } from "react";
import { ActionButton, Card, Chip, Choice, Demo, Done, Label, Row, TextButton, Title, peso } from "./ui";

const products = [
  { id: "tee", tab: "Tee", name: "Classic Tee", note: "Heavyweight cotton", price: 699, path: "M70 28 40 42 14 82l26 16 16-16v94h88V82l16 16 26-16-28-40-30-14c-8 14-52 14-60 0z" },
  { id: "hoodie", tab: "Hoodie", name: "Pullover Hoodie", note: "Soft fleece, relaxed fit", price: 1499, path: "M74 26c8-10 44-10 52 0l32 14 32 94-30 10-12-48v84H52V96l-12 48-30-10 32-94z" },
];
const colors = [
  ["Forest", "#1b6b34"], ["Sage", "#a9c4a1"], ["Sand", "#e3d6b8"], ["Charcoal", "#2b2f2e"], ["White", "#f4f4f0"],
];
const sizes = ["XS", "S", "M", "L", "XL"];
const payments = ["GCash", "Maya", "COD"];

export function RetailDemo() {
  const [view, setView] = useState<"shop" | "bag" | "checkout" | "done">("shop");
  const [product, setProduct] = useState(0);
  const [color, setColor] = useState(0);
  const [size, setSize] = useState("M");
  const [pay, setPay] = useState("GCash");
  const [bag, setBag] = useState<Record<string, number>>({});

  const item = products[product];
  const lines = Object.entries(bag).filter(([, qty]) => qty > 0).map(([key, qty]) => {
    const [id, c, s] = key.split("|");
    const p = products.find((x) => x.id === id)!;
    return { key, qty, name: p.name, detail: `${c} · Size ${s}`, amount: p.price * qty };
  });
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.amount, 0);
  const delivery = subtotal === 0 || subtotal >= 1500 ? 0 : 99;
  const total = subtotal + delivery;
  const change = (key: string, by: number) => setBag((b) => ({ ...b, [key]: Math.max(0, (b[key] ?? 0) + by) }));

  return (
    <Demo>
      <Card className="h-[178px]" tryTag>
        <Title name="Hinabi" sub="Apparel" />
        {view === "shop" && (
          <div className="mt-2 flex flex-1 gap-3.5">
            <div className="flex size-[100px] shrink-0 items-center justify-center rounded-[14px] border border-deep/8 bg-white/60">
              <svg width="86" height="86" viewBox="0 0 200 200" aria-hidden="true">
                <path d={item.path} fill={colors[color][1]} stroke="#0e2b25" strokeOpacity="0.25" strokeWidth="3" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="flex flex-1 flex-col">
              <div className="flex gap-1.5">
                {products.map((p, i) => <Chip key={p.id} on={i === product} onClick={() => setProduct(i)}>{p.tab}</Chip>)}
              </div>
              <span className="mt-2 text-[15px] font-semibold">{item.name}</span>
              <span className="text-[11px] text-muted">{item.note}</span>
              <span className="mt-auto text-xl font-semibold">{peso(item.price)}</span>
            </div>
          </div>
        )}
        {view === "bag" && (
          <div className="mt-1 flex min-h-0 flex-1 flex-col">
            <div className="flex justify-between">
              <span className="text-[12.5px] font-semibold">Your bag</span>
              <TextButton onClick={() => setView("shop")}>Keep shopping</TextButton>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">
              {lines.length === 0 && <p className="py-4 text-center text-xs text-muted">Your bag is empty. Pick a color and size to add something.</p>}
              {lines.map((l) => (
                <div key={l.key} className="flex items-center gap-2 border-t border-deep/8 py-1.5">
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[12.5px] font-medium">{l.name}</div>
                    <div className="text-[11px] text-muted">{l.detail}</div>
                  </div>
                  <button type="button" aria-label="Decrease" className="size-6 cursor-pointer text-green" onClick={() => change(l.key, -1)}>−</button>
                  <span className="text-xs font-semibold">{l.qty}</span>
                  <button type="button" aria-label="Increase" className="size-6 cursor-pointer text-green" onClick={() => change(l.key, 1)}>+</button>
                  <span className="w-14 text-right text-xs font-semibold">{peso(l.amount)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {view === "checkout" && (
          <div className="mt-1.5 flex flex-1 flex-col gap-1.5">
            <Label>Deliver to</Label>
            <div className="rounded-xl border border-deep/8 bg-white/60 px-3 py-2">
              <div className="text-[12.5px] font-semibold">Maria Santos (sample)</div>
              <div className="text-[11.5px] text-muted">Kamuning, Quezon City</div>
            </div>
            <div className="mt-auto flex justify-between">
              <span className="text-[11.5px] text-muted">{count} item(s) · {peso(total)}</span>
              <TextButton onClick={() => setView("bag")}>Edit bag</TextButton>
            </div>
          </div>
        )}
        {view === "done" && <Done title="Order placed" note={`HN-1043 · ${count} item(s) · ${peso(total)}`} />}
      </Card>
      <Card>
        {view === "shop" && (
          <>
            <div className="flex items-center gap-3">
              <span className="w-9 text-[11px] text-muted">Color</span>
              {colors.map(([name, hex], i) => (
                <button key={name} type="button" aria-label={name} aria-pressed={i === color} onClick={() => setColor(i)}
                  className={`size-[22px] cursor-pointer rounded-full ${i === color ? "ring-2 ring-green ring-offset-2" : "ring-1 ring-deep/20"}`}
                  style={{ background: hex }} />
              ))}
              <span className="ml-auto text-[11px]">{colors[color][0]}</span>
            </div>
            <div className="mt-4 flex items-center gap-1.5">
              <span className="w-10 text-[11px] text-muted">Size</span>
              {sizes.map((s) => <Chip key={s} on={s === size} onClick={() => setSize(s)} className="h-7 flex-1 rounded-[9px]">{s}</Chip>)}
            </div>
            <ActionButton className="mt-auto" onClick={() => { change(`${item.id}|${colors[color][0]}|${size}`, 1); setView("bag"); }}>
              Add to bag · {peso(item.price)}
            </ActionButton>
          </>
        )}
        {view === "bag" && (
          <>
            <div className="flex flex-col gap-1">
              <Row label="Subtotal" value={peso(subtotal)} />
              <Row label="Delivery" value={subtotal === 0 ? "-" : delivery === 0 ? "Free" : peso(delivery)} />
              <span className="text-[11px] text-muted">
                {subtotal === 0 ? "Free delivery over ₱1,500" : subtotal >= 1500 ? "Free delivery unlocked" : `${peso(1500 - subtotal)} to free delivery`}
              </span>
              <Row label="Total" value={peso(total)} big />
            </div>
            <ActionButton className="mt-auto" disabled={count === 0} onClick={() => setView("checkout")}>Checkout</ActionButton>
          </>
        )}
        {view === "checkout" && (
          <>
            <Label>Payment</Label>
            <div className="mt-2 flex gap-2">
              {payments.map((p) => <Choice key={p} label={p} on={p === pay} onClick={() => setPay(p)} />)}
            </div>
            <div className="mt-3.5"><Row label="Total" value={peso(total)} big /></div>
            <ActionButton className="mt-auto" disabled={count === 0} onClick={() => setView("done")}>
              {pay === "COD" ? "Place order" : `Pay with ${pay}`} · {peso(total)}
            </ActionButton>
          </>
        )}
        {view === "done" && (
          <>
            <p className="m-auto text-center text-xs text-muted">{pay === "COD" ? "Pay the rider on delivery" : `Paid with ${pay}. Delivery in 2 to 3 days`}</p>
            <ActionButton onClick={() => { setBag({}); setView("shop"); }}>Continue shopping</ActionButton>
          </>
        )}
      </Card>
    </Demo>
  );
}
