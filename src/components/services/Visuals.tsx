// The drawings on the Services page. They are decoration, so screen readers skip them.
const card = "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2";

export function DesignCard() {
  return (
    <div className={`${card} w-[250px] rounded-2xl bg-white/95 p-5 shadow-[0_24px_50px_-22px_rgba(14,43,37,0.55)]`}>
      <p className="text-[11.5px] text-body">Homepage</p>
      <p className="mt-5 flex items-baseline gap-2"><span className="font-display text-4xl">12</span><span className="text-[11px] text-green">screens designed</span></p>
      <div className="mt-3 flex h-[7px] gap-[3px]"><span className="flex-6 rounded bg-[#cfe3d3]" /><span className="flex-4 rounded bg-green" /><span className="flex-2 rounded bg-lime" /></div>
      <p className="mt-3 flex justify-between text-[10.5px] text-muted"><span>6 Wireframes</span><span>4 Mockups</span><span>2 Final</span></p>
    </div>
  );
}

export function BuildCard() {
  const stripes = "flex-1 rounded bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.18)_0_2px,transparent_2px_6px)]";
  return (
    <div className={`${card} w-[230px] rounded-2xl bg-[#0d1717] p-5 text-white shadow-[0_24px_50px_-22px_rgba(0,0,0,0.7)]`}>
      <p className="flex justify-between text-[11.5px]"><span>Sprint 4</span><span className="text-[#6f7c77]">Mon–Fri</span></p>
      <div className="mt-4 flex h-28 items-end gap-2.5"><span className={`${stripes} h-[38%]`} /><span className="h-full flex-1 rounded bg-[#5f8f6b]" /><span className={`${stripes} h-[62%]`} /><span className={`${stripes} h-[44%]`} /></div>
      <p className="mt-3 text-center text-xs text-white/80">On track, shipping weekly</p>
    </div>
  );
}

const circles = [
  ["bg-green text-white", "M5 11a6 6 0 1 0 12 0 6 6 0 1 0-12 0M15.5 15.5 20 20"],
  ["bg-[#f1f2f4] text-green", "M4 5.5h16v10.5H9.5L4 20z"],
  ["bg-lime text-forest", "M4 18l5-5 3 3 8-9M15 7h5v5"],
  ["bg-ink text-white", "M3.5 5.5h17v13h-17zM4 8l8 5.5L20 8"],
];

export function GrowCircles() {
  return (
    <div className={`${card} flex gap-1.5`}>
      <span className="absolute -top-9 left-1/2 -translate-x-1/2 rounded-md bg-white/95 px-2.5 py-1 text-[10.5px] whitespace-nowrap">New customers</span>
      {circles.map(([color, path]) => (
        <span key={path} className={`flex size-14 items-center justify-center rounded-full border-[3px] border-white/85 ${color}`}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
        </span>
      ))}
    </div>
  );
}

export function WireframeToScreen() {
  return (
    <svg viewBox="0 0 620 520" className="w-full" aria-hidden="true">
      <g transform="rotate(-5 169 246)">
        <rect x="44" y="86" width="250" height="320" rx="20" fill="#fff" fillOpacity="0.35" stroke="#0e2b25" strokeOpacity="0.32" strokeWidth="1.5" strokeDasharray="6 5" />
        <rect x="64" y="106" width="40" height="40" rx="10" fill="none" stroke="#0e2b25" strokeOpacity="0.32" strokeDasharray="6 5" />
        <g fill="#0e2b25" fillOpacity="0.12"><rect x="64" y="170" width="150" height="10" rx="5" /><rect x="64" y="194" width="190" height="10" rx="5" /><rect x="64" y="218" width="120" height="10" rx="5" /></g>
      </g>
      <rect x="238" y="64" width="330" height="372" rx="28" fill="#fff" fillOpacity="0.92" />
      <rect x="266" y="92" width="44" height="44" rx="13" fill="#1b6b34" fillOpacity="0.1" />
      <path d="M288 102l9 4v7c0 6-4 10-9 13-5-3-9-7-9-13v-7z" fill="none" stroke="#1b6b34" strokeWidth="2" />
      <g className="font-display" fill="#111" fontSize="28"><text x="266" y="200">Clear at</text><text x="266" y="232">a glance.</text></g>
      <g fill="#5f7a74" fontSize="14"><text x="266" y="266">Every screen has one job</text><text x="266" y="286">and one next step.</text></g>
      <path d="M282 368h112v24a16 16 0 0 1-16 16H266v-24a16 16 0 0 1 16-16z" fill="#1b6b34" />
      <text x="330" y="393" textAnchor="middle" fill="#fff" fontSize="14">Get started</text>
      <path d="M157 320l20 10-9 3-3 9z" fill="#9acd00" stroke="#134e26" strokeWidth="1.5" strokeLinejoin="round" />
      {["#111111", "#1b6b34", "#9acd00", "#f1f2f4"].map((color, i) => <circle key={color} cx={57 + i * 36} cy="471" r="13" fill={color} />)}
    </svg>
  );
}

export function Layers() {
  return (
    <div className="dark-panel space-y-3 rounded-[28px] p-6 sm:p-10 lg:space-y-6 lg:rounded-[36px]">
      <p className="ml-auto flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11.5px] text-white lg:hidden"><span className="size-1.5 rounded-full bg-lime" />Live</p>
      {[["Interface", "What your customers use"], ["Logic", "Where the work happens"], ["Data", "What you can trust"]].map(([name, text]) => (
        <div key={name} className="flex items-center justify-between gap-4 rounded-3xl border border-white/25 bg-white/10 px-6 py-5 text-white">
          <div>
            <p className="font-display text-[11px] font-medium tracking-[0.14em] text-lime uppercase">{name}</p>
            <p className="mt-2 font-display text-lg sm:text-2xl">{text}</p>
          </div>
          <span className="size-2.5 shrink-0 rounded-full bg-lime shadow-[0_0_18px_rgba(154,205,0,0.6)]" />
        </div>
      ))}
    </div>
  );
}

export function GrowthChart() {
  return (
    <div className="glass rounded-[36px] p-6">
      <ul className="flex flex-wrap gap-2 text-[12.5px]">
        {["Search", "Social", "Ads", "Email"].map((tag, i) => <li key={tag} className={`rounded-full border px-4 py-1.5 ${i === 0 ? "border-green bg-green text-white" : "border-deep/10 bg-white/70 text-body"}`}>{tag}</li>)}
      </ul>
      <p className="mt-5 inline-block rounded-2xl bg-white/90 px-4 py-3">
        <span className="block font-display text-[11px] tracking-[0.14em] text-muted uppercase">New customers</span>
        <span className="font-display text-xl">↗ Every month</span>
      </p>
      <svg viewBox="30 90 570 340" className="mt-4 w-full" fill="none" aria-hidden="true">
        <path d="M40 160H580M40 240H580M40 320H580M40 400H580" stroke="#0e2b25" strokeOpacity="0.1" />
        <path d="M40 410C110 404 150 384 200 372S300 346 350 292 450 232 500 190 548 130 580 108" stroke="#1b6b34" strokeWidth="3" strokeLinecap="round" />
        <circle cx="580" cy="108" r="7" fill="#9acd00" stroke="#134e26" strokeWidth="2" />
      </svg>
    </div>
  );
}
