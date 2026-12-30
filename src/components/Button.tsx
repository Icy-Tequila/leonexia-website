import Link from "next/link";

const styles = {
  primary:
    "rounded-tr-2xl rounded-bl-2xl border border-white/20 bg-linear-135 from-green to-green/90 text-white shadow-[0_16px_30px_-12px_rgba(27,107,52,0.55)]",
  secondary:
    "rounded-tl-2xl rounded-br-2xl border border-white/70 bg-linear-135 from-white/70 to-white/30 text-deep shadow-[0_0_0_1px_rgba(14,43,37,0.06),0_14px_30px_-14px_rgba(14,43,37,0.35)] backdrop-blur-xl",
  lime: "rounded-tr-2xl rounded-bl-2xl bg-lime-soft font-medium text-ink shadow-[0_14px_34px_-12px_rgba(154,205,0,0.6)]",
  onDark:
    "rounded-tl-2xl rounded-br-2xl border border-white/40 bg-white/15 font-medium text-white backdrop-blur-xl",
};

export const buttonClass = (variant: keyof typeof styles = "primary") =>
  `inline-flex min-h-12 items-center justify-center gap-2 px-7 text-sm font-light whitespace-nowrap cursor-pointer transition hover:-translate-y-px ${styles[variant]}`;

export function Button({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: keyof typeof styles;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={`${buttonClass(variant)} ${className}`}>
      {children}
    </Link>
  );
}
