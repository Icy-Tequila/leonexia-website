// Two-line headline. The second line fades from dark to grey.
export function SectionHeading({
  line1,
  line2,
  dark = false,
  as: Tag = "h2",
  className = "text-4xl md:text-6xl",
}: {
  line1: string;
  line2: string;
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
}) {
  const fade = dark ? "from-white to-[#6f7c77]" : "from-ink to-[#8e9a94]";
  return (
    <Tag className={`font-display font-light leading-[1.05] tracking-[-0.03em] ${dark ? "text-white" : "text-ink"} ${className}`}>
      {line1}
      <br />
      <span className={`bg-linear-to-r bg-clip-text text-transparent ${fade}`}>{line2}</span>
    </Tag>
  );
}
