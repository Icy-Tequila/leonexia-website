// Small green label with a short line, shown above a headline.
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-display text-xs font-medium tracking-[0.14em] text-green uppercase">
      <span className="h-px w-6 bg-green" />
      {children}
    </p>
  );
}
