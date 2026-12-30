// Simple drawings for the sample projects, each on its own coloured background.
const bars = (y: number) => <rect x="100" y={y} width="150" height="8" rx="4" fill="#dde7e0" />;

const art = {
  fleet: {
    background: "bg-[radial-gradient(90%_70%_at_70%_0%,#6f8e9c,transparent_65%),linear-gradient(#4f7a86,#0f2a2e)]",
    shapes: (
      <>
        <rect x="28" y="44" width="244" height="190" rx="18" fill="#fff" fillOpacity="0.1" stroke="#fff" strokeOpacity="0.3" />
        <path d="M48 206C86 120 132 214 170 142S238 92 256 70" fill="none" stroke="#9acd00" strokeWidth="4" strokeLinecap="round" />
        <circle cx="48" cy="206" r="7" fill="#fff" /><circle cx="256" cy="70" r="8" fill="#9acd00" />
        <rect x="46" y="58" width="104" height="44" rx="11" fill="#fff" /><rect x="58" y="70" width="52" height="7" rx="3.5" fill="#111" />
        <rect x="170" y="196" width="86" height="24" rx="12" fill="#9acd00" />
      </>
    ),
  },
  system: {
    background: "bg-[radial-gradient(80%_60%_at_50%_0%,rgba(154,205,0,0.85),transparent_70%),linear-gradient(#1b6b34,#134e26)]",
    shapes: (
      <>
        <rect x="28" y="40" width="244" height="204" rx="16" fill="#fff" />
        <path d="M44 40h40v204H44a16 16 0 0 1-16-16V56a16 16 0 0 1 16-16z" fill="#134e26" />
        <rect x="38" y="62" width="14" height="14" rx="4" fill="#9acd00" />
        <rect x="100" y="58" width="90" height="10" rx="5" fill="#111" />
        {bars(92)}{bars(120)}{bars(148)}{bars(176)}
        <g fill="#1b6b34"><rect x="100" y="92" width="96" height="8" rx="4" /><rect x="100" y="120" width="60" height="8" rx="4" /><rect x="100" y="148" width="124" height="8" rx="4" /></g>
        <rect x="100" y="176" width="80" height="8" rx="4" fill="#9acd00" />
      </>
    ),
  },
  pos: {
    background: "bg-[radial-gradient(90%_80%_at_80%_100%,#9acd00,transparent_70%),linear-gradient(#ddebc4,#ddebc4)]",
    shapes: (
      <>
        <rect x="88" y="22" width="124" height="256" rx="24" fill="#111" /><rect x="94" y="30" width="112" height="240" rx="18" fill="#fff" />
        <rect x="108" y="46" width="48" height="8" rx="4" fill="#111" />
        <g fill="#e3efd3"><rect x="106" y="82" width="42" height="42" rx="10" /><rect x="152" y="82" width="42" height="42" rx="10" /><rect x="106" y="130" width="42" height="42" rx="10" /></g>
        <rect x="152" y="130" width="42" height="42" rx="10" fill="#9acd00" />
        <rect x="106" y="226" width="88" height="30" rx="15" fill="#1b6b34" />
      </>
    ),
  },
  store: {
    background: "bg-[radial-gradient(100%_90%_at_60%_100%,#4e8f4b,transparent_70%),linear-gradient(#cfe3d3,#cfe3d3)]",
    shapes: (
      <>
        <g fill="#fff"><rect x="36" y="44" width="106" height="120" rx="16" /><rect x="158" y="44" width="106" height="120" rx="16" /><rect x="36" y="176" width="106" height="84" rx="16" /><rect x="158" y="176" width="106" height="84" rx="16" /></g>
        <circle cx="89" cy="92" r="26" fill="#1b6b34" /><circle cx="211" cy="92" r="26" fill="#9acd00" />
        <g fill="#111"><rect x="50" y="134" width="50" height="7" rx="3.5" /><rect x="172" y="134" width="50" height="7" rx="3.5" /><rect x="50" y="226" width="44" height="18" rx="9" /><rect x="172" y="226" width="44" height="18" rx="9" /></g>
      </>
    ),
  },
  brand: {
    background: "bg-linear-to-b from-[#e9f2da] to-[#bfd9a8]",
    shapes: (
      <>
        <circle cx="150" cy="116" r="70" fill="#134e26" /><circle cx="150" cy="116" r="38" fill="#9acd00" /><circle cx="168" cy="98" r="14" fill="#134e26" />
        <rect x="98" y="206" width="104" height="9" rx="4.5" fill="#111" />
        {["#111111", "#1b6b34", "#9acd00", "#ffffff", "#8e9a94"].map((color, i) => <circle key={color} cx={76 + i * 37} cy="262" r="15" fill={color} />)}
      </>
    ),
  },
  website: {
    background: "bg-[radial-gradient(90%_80%_at_10%_100%,#6f8e9c,transparent_70%),linear-gradient(#dce6e6,#dce6e6)]",
    shapes: (
      <>
        <rect x="24" y="46" width="252" height="204" rx="16" fill="#fff" />
        <g fill="#dde7e0"><circle cx="42" cy="64" r="4" /><circle cx="56" cy="64" r="4" /><circle cx="70" cy="64" r="4" /></g>
        <rect x="44" y="108" width="132" height="14" rx="7" fill="#111" /><rect x="44" y="130" width="100" height="14" rx="7" fill="#8e9a94" />
        <rect x="44" y="198" width="70" height="24" rx="12" fill="#9acd00" />
        <rect x="192" y="92" width="68" height="132" rx="12" fill="#1b6b34" /><circle cx="226" cy="132" r="18" fill="#9acd00" />
      </>
    ),
  },
};

export type ArtName = keyof typeof art;

export function ProjectArt({ name, className = "" }: { name: ArtName; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${art[name].background} ${className}`}>
      <svg viewBox="0 0 300 300" aria-hidden="true" className="absolute inset-4 size-[calc(100%-2rem)] drop-shadow-xl transition duration-700 group-hover:scale-105">
        {art[name].shapes}
      </svg>
    </div>
  );
}
