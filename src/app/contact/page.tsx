import type { Metadata } from "next";
import { BookingButton } from "@/components/BookingButton";
import { Button } from "@/components/Button";
import { ContactForm } from "@/components/contact/ContactForm";
import { Eyebrow } from "@/components/home/Eyebrow";
import { Icon } from "@/components/Icon";
import { Breadcrumbs, Fade, bigTitle, wrap } from "@/components/PageParts";
import { Socials } from "@/components/Socials";
import { contact, proposalHref } from "@/data/site";

export const metadata: Metadata = { title: "Contact", description: "Reach Leonexia by phone, WhatsApp or email." };

const details = [
  { label: "Mobile / WhatsApp", value: contact.phone, href: contact.phoneHref, icon: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" },
  { label: "Email", value: contact.email, href: `mailto:${contact.email}`, icon: "M3 5h18v14H3zM3.5 7l8.5 6 8.5-6" },
  { label: "Address", value: "Tandang Sora, Quezon City", href: "", icon: "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM9.500 9.500a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0-5 0" },
];

export default function ContactPage() {
  return (
    <div className="grid-bg">
      <header className={`${wrap} pt-24 lg:pt-[104px]`}>
        <Breadcrumbs items={[{ label: "Contact" }]} />
        <div className="lg:pl-[120px]">
          <h1 className={`${bigTitle} mt-10`}>Let’s start a<br /><Fade>conversation.</Fade></h1>
          <p className="mt-8 max-w-[560px] leading-relaxed text-muted lg:text-[17px]">Have a question, an idea, or a project you’d like to discuss? Reach out to us, request a proposal, or book a virtual meeting.</p>
          <div className="mt-10 h-px max-w-[1040px] bg-linear-to-r from-deep/30 to-deep/5 lg:mt-16" />
        </div>
      </header>

      <section className={`${wrap} pt-8 pb-16 lg:py-[72px] lg:pb-36`}>
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:pl-[120px]">
          <div className="lg:w-[400px]">
            <Eyebrow>Contact details</Eyebrow>
            <ul className="mt-8 space-y-7">
              {details.map((item) => (
                <li key={item.label} className="flex items-center gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-linear-135 from-green to-forest text-white"><Icon path={item.icon} /></span>
                  <span className="min-w-0">
                    <span className="block text-[13.5px] text-muted">{item.label}</span>
                    {item.href ? <a href={item.href} className="mt-1 block text-base break-words hover:text-green sm:text-lg">{item.value}</a> : <span className="mt-1 block text-base sm:text-lg">{item.value}</span>}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:gap-2.5 lg:mt-10">
              <Button href={proposalHref}>Request a Proposal</Button>
              <BookingButton variant="secondary" />
            </div>
            <div className="mt-9 border-t border-deep/10 pt-6">
              <p className="text-sm text-muted">Follow us on</p>
              <div className="mt-3.5 flex gap-2.5"><Socials itemClass="border-deep/15 bg-white/70 text-ink hover:bg-green hover:text-white max-lg:aria-[label=LinkedIn]:order-1" /></div>
            </div>
          </div>
          <div className="lg:w-[520px]"><ContactForm /></div>
        </div>
      </section>
    </div>
  );
}
