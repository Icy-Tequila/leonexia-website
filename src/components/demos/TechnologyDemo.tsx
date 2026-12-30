"use client";
import { useState } from "react";
import { ActionButton, Card, Choice, Chip, Demo, Label, TextButton, Title } from "./ui";

type Ticket = { id: number; title: string; status: "Open" | "In progress" | "Resolved"; messages: { agent: boolean; text: string }[] };
const first: Ticket[] = [
  { id: 1042, title: "Can’t connect to office Wi-Fi", status: "Open", messages: [{ agent: false, text: "My laptop keeps dropping the Wi-Fi in the meeting room." }] },
  { id: 1041, title: "Printer offline, 2nd floor", status: "Open", messages: [{ agent: false, text: "The shared printer shows offline since this morning." }] },
  { id: 1039, title: "Reset email password", status: "Resolved", messages: [{ agent: false, text: "I forgot my email password." }, { agent: true, text: "Reset link sent. Please check your inbox." }] },
];
const issues = ["Wi-Fi keeps dropping", "Laptop won’t boot", "Locked out of account"];
const replies = ["Please restart and try again", "Connecting remotely now"];
const badge = { Open: "bg-[#fdefd0] text-[#8a5a00]", "In progress": "bg-lime-tint text-forest", Resolved: "bg-mint text-muted" };

export function TechnologyDemo() {
  const [view, setView] = useState<"list" | "ticket" | "new">("list");
  const [tickets, setTickets] = useState(first);
  const [selected, setSelected] = useState(1042);
  const [issue, setIssue] = useState(0);
  const current = tickets.find((t) => t.id === selected)!;
  const open = tickets.filter((t) => t.status !== "Resolved").length;
  const closed = current.status === "Resolved";
  const update = (change: Partial<Ticket>) => setTickets(tickets.map((t) => (t.id === selected ? { ...t, ...change } : t)));

  return (
    <Demo>
      <Card className="h-[178px]" tryTag>
        <Title name="Sentro IT Helpdesk" sub="Quezon City" />
        <div className="mt-2.5 flex gap-2">
          {[["Open tickets", 6 + open], ["Resolved today", 14 + tickets.length - open], ["Uptime", "99.98%"]].map(([label, value]) => (
            <div key={label} className="flex-1 rounded-xl border border-deep/8 bg-white/60 px-2.5 py-2">
              <div className="text-[10.5px] text-muted">{label}</div>
              <div className="text-xl font-semibold">{value}</div>
            </div>
          ))}
        </div>
        <span className="mt-auto text-[10.5px] text-muted">Last 30 days · 1 minor incident</span>
        <div className="mt-1 flex h-3.5 gap-0.5">
          {Array.from({ length: 30 }, (_, i) => <span key={i} className={`flex-1 rounded-sm ${i === 17 ? "bg-[#e8c66a]" : "bg-lime"}`} />)}
        </div>
      </Card>
      <Card>
        {view === "list" && (
          <>
            <div className="flex justify-between">
              <span className="text-[12.5px] font-semibold">Tickets</span>
              <TextButton onClick={() => setView("new")}>+ New ticket</TextButton>
            </div>
            <div className="mt-2 flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto">
              {tickets.map((t) => (
                <button key={t.id} type="button" onClick={() => { setSelected(t.id); setView("ticket"); }}
                  className="flex h-[38px] shrink-0 cursor-pointer items-center gap-2 rounded-[11px] border border-deep/8 bg-white/60 px-3 text-left hover:border-green">
                  <span className="flex min-w-0 flex-1 flex-col leading-tight">
                    <span className="truncate text-xs font-semibold">{t.title}</span>
                    <span className="text-[10.5px] text-muted">#{t.id}</span>
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badge[t.status]}`}>{t.status}</span>
                </button>
              ))}
            </div>
          </>
        )}
        {view === "ticket" && (
          <>
            <div className="flex justify-between">
              <TextButton onClick={() => setView("list")}>← Tickets</TextButton>
              <span className="text-[11px] text-muted">#{current.id}</span>
            </div>
            <div className="mt-1 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto">
              <span className="text-xs font-semibold">{current.title}</span>
              {current.messages.map((m, i) => (
                <span key={i} className={`max-w-[82%] shrink-0 rounded-[10px] border border-deep/8 px-2.5 py-1 text-[11.5px] ${m.agent ? "self-end bg-lime-tint" : "self-start bg-white/60"}`}>{m.text}</span>
              ))}
            </div>
            <div className="mt-1.5 flex gap-1.5">
              {replies.map((text) => (
                <Chip key={text} on={false} disabled={closed} className="h-6 flex-1 rounded-[9px] !text-[10.5px]"
                  onClick={() => update({ status: "In progress", messages: [...current.messages, { agent: true, text }] })}>{text}</Chip>
              ))}
            </div>
            <ActionButton className="mt-1.5 !h-8" disabled={closed} onClick={() => { update({ status: "Resolved" }); setView("list"); }}>
              {closed ? "Resolved" : "Mark as resolved"}
            </ActionButton>
          </>
        )}
        {view === "new" && (
          <>
            <div className="flex justify-between">
              <TextButton onClick={() => setView("list")}>← Tickets</TextButton>
              <Label>What’s the problem?</Label>
            </div>
            <div className="mt-2 flex flex-col gap-1">
              {issues.map((text, i) => <div key={text} className="flex h-8"><Choice label={text} on={i === issue} onClick={() => setIssue(i)} /></div>)}
            </div>
            <ActionButton className="mt-auto !h-8" onClick={() => {
              const id = Math.max(...tickets.map((t) => t.id)) + 1;
              setTickets([{ id, title: issues[issue], status: "Open", messages: [{ agent: false, text: `Hi, I need help: ${issues[issue].toLowerCase()}.` }] }, ...tickets]);
              setView("list");
            }}>Open ticket</ActionButton>
          </>
        )}
      </Card>
    </Demo>
  );
}
