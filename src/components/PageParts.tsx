import Link from "next/link";

// Small pieces that the inner pages share.
export const wrap = "mx-auto w-full max-w-[1440px] px-6 lg:px-20";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-left">
      <ol className="flex flex-wrap items-center gap-2 text-xs text-muted">
        {[{ label: "Home", href: "/" }, ...items].map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">›</span>}
            {"href" in item && item.href ? (
              <Link href={item.href} className="hover:text-green">{item.label}</Link>
            ) : (
              <span aria-current="page" className="text-ink">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// Grey fading end of a headline.
export function Fade({ children }: { children: React.ReactNode }) {
  return <span className="bg-linear-to-r from-ink to-[#8e9a94] bg-clip-text text-transparent">{children}</span>;
}

export const bigTitle = "font-display font-light leading-[1.02] tracking-[-0.035em] text-[44px] sm:text-6xl lg:text-[76px]";
