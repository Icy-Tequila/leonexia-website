import Link from "next/link";
import { serviceGroups } from "@/data/services";
import { contact, proposalHref } from "@/data/site";
import { BookingButton } from "./BookingButton";
import { Button } from "./Button";
import { Logo } from "./Logo";
import { SectionHeading } from "./SectionHeading";
import { Socials } from "./Socials";

const company = [
  { label: "About", href: "/about/" },
  { label: "Projects", href: "/projects/" },
  { label: "Industries", href: "/#solutions" },
  { label: "Blog", href: "/blog/" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact/" },
  { label: "Careers", href: "/careers/" },
];

const linkClass = "text-sm text-[#a9b2ae] transition hover:text-white";
const markClass = "font-display text-[11px] font-medium tracking-[0.14em] text-[#808c87] uppercase";

function Column({ title, wide = false, children }: { title: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <div className={wide ? "col-span-2 lg:col-span-1" : ""}>
      <h2 className="mb-6 flex items-center gap-3 font-display text-xs font-medium tracking-[0.14em] text-lime uppercase">
        <span aria-hidden="true" className="h-px w-6 bg-white/30" />
        {title}
      </h2>
      <div className="flex flex-col items-start gap-3.5">{children}</div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto max-w-[1440px] px-6 py-12 lg:px-20">
        <div className="flex justify-between gap-4">
          <span className={markClass}>Leonexia · Quezon City</span>
          <span className={markClass}>Est. 2025</span>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <div>
            <Logo light />
            <p className="mt-3 text-[15px] font-semibold text-lime">Design. Build. Grow.</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#a9b2ae]">
              Leonexia is a software development company in the Philippines. We design, build, and grow digital solutions that help businesses work better.
            </p>
          </div>
          <div>
            <p className="mb-4 font-display text-xs font-medium tracking-[0.14em] text-lime uppercase">Start now</p>
            <SectionHeading dark line1="Have a project in mind?" line2="Let's build it together." className="text-3xl md:text-[40px]" />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={proposalHref} variant="lime">Request a Proposal</Button>
              <BookingButton label="Book a Call" variant="onDark" />
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 border-t border-white/10 pt-14 lg:grid-cols-4">
          <Column title="Services">
            {serviceGroups.flatMap((group) => group.services).map((service) => (
              <Link key={service.id} href={`/services/#${service.id}`} className={linkClass}>{service.label}</Link>
            ))}
          </Column>
          <Column title="Company">
            {company.map((item) => (
              <Link key={item.label} href={item.href} className={linkClass}>{item.label}</Link>
            ))}
          </Column>
          <Column title="Contact" wide>
            <a href={contact.phoneHref} className={linkClass}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`} className={`${linkClass} break-all`}>{contact.email}</a>
            <span className="text-sm text-[#a9b2ae]">{contact.city}</span>
          </Column>
          <Column title="About" wide>
            <span className="text-sm text-[#a9b2ae]">Software development company</span>
            <span className="text-sm text-[#a9b2ae]">Founded 2025</span>
          </Column>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8">
          <span className="text-[13px] text-[#a9b2ae]">© 2026 Leonexia. All rights reserved.</span>
          <div className="flex items-center gap-3">
            <span className={markClass}>Follow Leonexia</span>
            <Socials itemClass="border-white/15 bg-white/5 hover:bg-white/10" />
          </div>
          <span className={markClass}>Quezon City · PH</span>
        </div>
      </div>
    </footer>
  );
}
