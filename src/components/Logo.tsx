// The Leonexia logo. Use `light` on dark backgrounds.
export function Logo({ light = false, className = "h-7" }: { light?: boolean; className?: string }) {
  return <img src={`/images/logo-${light ? "light" : "dark"}.webp`} alt="Leonexia" className={`w-auto ${className}`} />;
}
