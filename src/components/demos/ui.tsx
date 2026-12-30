// Small building blocks shared by the ten sample apps.

export function Demo({ children }: { children: React.ReactNode }) {
  return <div className="flex w-full max-w-[340px] flex-col gap-3 text-deep">{children}</div>;
}

export function Card({ children, className = "h-[190px]", tryTag = false }: { children: React.ReactNode; className?: string; tryTag?: boolean }) {
  return (
    <div className={`glass relative flex flex-col rounded-[20px] px-[18px] pt-3.5 pb-4 ${className}`}>
      {tryTag && (
        <span aria-hidden="true" className="try-tag pointer-events-none absolute top-3.5 right-4 text-[11px] text-[#7da800]">
          Try this, it&apos;s clickable
        </span>
      )}
      {children}
    </div>
  );
}

export function Title({ name, sub }: { name: string; sub: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-sm leading-tight font-semibold">{name}</span>
      <span className="text-[11px] text-muted">{sub}</span>
    </div>
  );
}

const tones = {
  soft: "border-green bg-mint text-green font-semibold",
  solid: "border-green bg-green text-white font-semibold",
  lime: "border-lime bg-lime-tint font-semibold",
};

export function Chip({ on, tone = "soft", className = "h-[26px] rounded-full px-2.5", children, ...props }:
  { on: boolean; tone?: keyof typeof tones } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-pressed={on}
      className={`cursor-pointer border text-[11.5px] transition-colors hover:border-green disabled:cursor-default disabled:line-through disabled:opacity-40 ${on ? tones[tone] : "border-deep/8 bg-white/60"} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

// A round "radio button" style choice.
export function Choice({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <Chip on={on} onClick={onClick} className="flex h-9 flex-1 items-center justify-center gap-2 rounded-[11px] px-2">
      <span className={`size-[15px] shrink-0 rounded-full bg-white ${on ? "border-[5px] border-green" : "border-[1.5px] border-[#b7c4bd]"}`} />
      {label}
    </Chip>
  );
}

export function ActionButton({ className = "", children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={`h-9 shrink-0 cursor-pointer bg-linear-135 from-forest to-forest/80 text-[13px] font-medium text-white [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,10px_100%,0_calc(100%-10px))] disabled:cursor-default disabled:opacity-45 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function TextButton({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className="cursor-pointer text-[11.5px] text-green underline underline-offset-3" {...props}>
      {children}
    </button>
  );
}

export function Check({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5 10 17.5 19 7.5" />
    </svg>
  );
}

export function Done({ title, note }: { title: string; note: string }) {
  return (
    <div role="status" className="flex flex-1 flex-col items-center justify-center gap-1 text-center">
      <span className="flex size-10 items-center justify-center rounded-full bg-mint text-green"><Check /></span>
      <span className="mt-1 text-[15px] font-semibold">{title}</span>
      <span className="text-[11.5px] text-muted">{note}</span>
    </div>
  );
}

export const Label = ({ children }: { children: React.ReactNode }) => (
  <span className="text-[9.5px] font-semibold tracking-[0.08em] text-muted uppercase">{children}</span>
);

export const Row = ({ label, value, big = false }: { label: string; value: string; big?: boolean }) => (
  <div className="flex items-baseline justify-between gap-2">
    <span className="text-xs text-muted">{label}</span>
    <span className={big ? "text-[17px] font-semibold" : "text-xs font-semibold"}>{value}</span>
  </div>
);

export const peso = (n: number) => "₱" + Math.round(n).toLocaleString("en-US");

// The next few days, starting tomorrow (offset 1).
export function dayAt(offset: number) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return {
    weekday: d.toLocaleDateString("en-US", { weekday: "short" }),
    date: d.getDate(),
    label: d.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short" }),
  };
}
