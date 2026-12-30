// Pretend screens for the Fleet Tracker sample. They are drawings, so they scale cleanly to any size.
const fleet = [
  ["Truck 07", "On time", "#1b6b34", "#e3f0c8"],
  ["Van 03", "On time", "#1b6b34", "#e3f0c8"],
  ["Truck 12", "Delayed", "#a8461f", "#f6ddd2"],
  ["Van 09", "Loading", "#4c635e", "#e4eae7"],
];

export function Dashboard(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 900 520" role="img" aria-label="Sample dispatch board with a live map and vehicle list" {...props}>
      <rect width="900" height="520" rx="18" fill="#f4f7f5" />
      <path d="M18 0h122v520H18a18 18 0 0 1-18-18V18A18 18 0 0 1 18 0z" fill="#134e26" />
      <circle cx="31" cy="33" r="11" fill="#9acd00" />
      {[89, 129, 169, 209, 249].map((y) => <rect key={y} x="26" y={y} width="88" height="8" rx="4" fill="#fff" fillOpacity="0.5" />)}
      {[["On the road", "24", "#111111", 164], ["On time", "92%", "#1b6b34", 408], ["Delayed", "3", "#a8461f", 652]].map(([label, value, color, x]) => (
        <g key={label} transform={`translate(${x} 74)`}>
          <rect width="224" height="84" rx="14" fill="#fff" />
          <text x="18" y="28" fontSize="12" fill="#5f7a74">{label}</text>
          <text x="18" y="66" fontSize="32" fontWeight="300" fill={String(color)}>{value}</text>
        </g>
      ))}
      <g transform="translate(164 176)">
        <rect width="430" height="320" rx="14" fill="#e7f0e9" />
        <g fill="none" strokeLinecap="round">
          <path d="M0 250C80 200 120 260 200 190S300 120 430 70" stroke="#fff" strokeWidth="14" />
          <path d="M40 280C100 210 150 250 210 180S320 130 400 60" stroke="#1b6b34" strokeWidth="4" />
          <path d="M60 90C120 120 150 80 230 120S330 230 410 250" stroke="#9acd00" strokeWidth="4" strokeDasharray="2 9" />
        </g>
        <circle cx="210" cy="180" r="8" fill="#1b6b34" /><circle cx="400" cy="60" r="8" fill="#9acd00" /><circle cx="230" cy="120" r="7" fill="#134e26" />
        <rect x="16" y="16" width="120" height="34" rx="12" fill="#fff" /><text x="28" y="37" fontSize="11" fill="#111">Truck 07 · 12 min</text>
      </g>
      <g transform="translate(614 176)">
        <rect width="262" height="320" rx="14" fill="#fff" />
        <text x="16" y="30" fontSize="13" fontWeight="500">Fleet</text>
        {fleet.map(([name, status, ink, chip], i) => (
          <g key={name} transform={`translate(0 ${60 + i * 64})`}>
            <circle cx="20" cy="14" r="4" fill={ink} />
            <text x="34" y="18" fontSize="13" fontWeight="500">{name}</text>
            <rect x="176" y="3" width="70" height="22" rx="11" fill={chip} />
            <text x="211" y="18" fontSize="11" textAnchor="middle" fill={ink}>{status}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

export function DriverPhone(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 232 470" role="img" aria-label="Sample driver app showing the next stop" {...props}>
      <rect width="232" height="470" rx="40" fill="#111" />
      <rect x="8" y="8" width="216" height="454" rx="32" fill="#f4f7f5" />
      <text x="26" y="60" fontSize="12" fill="#5f7a74">Next stop</text>
      <text x="26" y="84" fontSize="16" fontWeight="500">Blue Ridge Hardware</text>
      <rect x="22" y="108" width="188" height="96" rx="20" fill="#1b6b34" />
      <text x="38" y="134" fontSize="11" fill="#cfe3d3">Arrives in</text>
      <text x="38" y="172" fontSize="34" fontWeight="300" fill="#fff">12 min</text>
      <rect x="38" y="186" width="156" height="4" rx="2" fill="#fff" fillOpacity="0.2" /><rect x="38" y="186" width="90" height="4" rx="2" fill="#9acd00" />
      {[["PICK UP", "Warehouse A"], ["DROP OFF", "Blue Ridge Hardware"], ["DROP OFF", "Cubao Mini Mart"]].map(([kind, place], i) => (
        <g key={place} transform={`translate(0 ${232 + i * 52})`}>
          <circle cx="28" cy="6" r="5" fill={i === 1 ? "#9acd00" : "#c4d2c9"} />
          <text x="46" y="4" fontSize="9" fill="#5f7a74">{kind}</text>
          <text x="46" y="20" fontSize="13" fontWeight="500">{place}</text>
        </g>
      ))}
      <rect x="22" y="398" width="188" height="44" rx="22" fill="#9acd00" />
      <text x="116" y="425" fontSize="13" fontWeight="600" textAnchor="middle">Mark as delivered</text>
    </svg>
  );
}

export function WeeklyReport(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 420 290" role="img" aria-label="Sample chart of on-time deliveries by day" {...props}>
      <rect width="420" height="290" rx="20" fill="#fff" />
      <text x="24" y="34" fontSize="13" fontWeight="500">Deliveries this week</text>
      <text x="24" y="52" fontSize="11" fill="#5f7a74">On-time rate by day</text>
      {[84, 118, 95, 148, 110, 175, 133].map((height, i) => (
        <g key={i}>
          <rect x={24 + i * 56} y={254 - height} width="30" height={height} rx="8" fill={i === 5 ? "#9acd00" : "#cfe3d3"} />
          <text x={39 + i * 56} y="274" fontSize="10" textAnchor="middle" fill="#5f7a74">{"MTWTFSS"[i]}</text>
        </g>
      ))}
    </svg>
  );
}
