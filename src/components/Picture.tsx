// Shows a picture, or a labelled stand-in box while there is no picture file yet.
export function Picture({ src, alt, label, className = "" }: { src: string; alt: string; label: string; className?: string }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={`object-cover ${className}`} />;
  return (
    <span aria-hidden="true" className={`flex items-center justify-center bg-linear-135 from-[#e4ece7] to-[#c3d3ca] p-2 text-center text-[10px] leading-tight text-muted ${className}`}>
      {label}
    </span>
  );
}
