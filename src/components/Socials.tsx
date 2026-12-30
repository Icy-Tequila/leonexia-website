import { socials } from "@/data/site";

const links = [
  {
    label: "LinkedIn",
    href: socials.linkedin,
    icon: <path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11.5H3zM10 9.75h3.8v1.6h.06c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.63 4.74 6.05v5.9h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75v5.3h-4z" />,
  },
  {
    label: "Instagram",
    href: socials.instagram,
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.5" />
      </g>
    ),
  },
  {
    label: "Facebook",
    href: socials.facebook,
    icon: <path fill="currentColor" d="M14 8h3V4.5h-3.2C10.6 4.5 9.5 6.3 9.5 8.6V11H7v3.5h2.5V21H13v-6.5h2.7L16.2 11H13V8.9c0-.6.3-.9 1-.9z" />,
  },
];

export function Socials({ itemClass }: { itemClass: string }) {
  return links.map((link) => (
    <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label} className={`flex size-11 items-center justify-center rounded-xl border transition ${itemClass}`}>
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">{link.icon}</svg>
    </a>
  ));
}
