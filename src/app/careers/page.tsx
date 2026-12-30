import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow } from "@/components/home/Eyebrow";
import { Breadcrumbs, Fade, bigTitle, wrap } from "@/components/PageParts";

export const metadata: Metadata = { title: "Careers", description: "Working at Leonexia, a software development company in Quezon City." };

const people = [
  ["Designers", "People who sweat the small stuff and still ship."],
  ["Developers", "People who like turning messy processes into tidy systems."],
  ["Project leads", "People who keep everyone calm, clear and informed."],
  ["Support", "People who stay with a client long after launch."],
];

const links = [
  { href: "/projects/", title: "Our work", text: "See what we have built.", cover: "bg-linear-to-b from-[#4f7a86] to-[#0f2a2e]" },
  { href: "/about/", title: "Our story", text: "How a thesis turned into a team.", cover: "bg-[radial-gradient(80%_60%_at_50%_0%,rgba(154,205,0,0.85),transparent_70%),linear-gradient(#1b6b34,#134e26)]" },
  { href: "/services/", title: "What we do", text: "Design, build and grow.", cover: "bg-[radial-gradient(90%_80%_at_80%_100%,#9acd00,transparent_70%),linear-gradient(#ddebc4,#ddebc4)]" },
];

export default function CareersPage() {
  return (
    <div className="grid-bg">
      <header className={`${wrap} pt-24 lg:pt-[104px]`}>
        <Breadcrumbs items={[{ label: "Careers" }]} />
        <h1 className={`${bigTitle} mt-10`}>Join us and be part<br /><Fade>of our mission.</Fade></h1>
        <p className="mt-8 max-w-[560px] leading-relaxed text-muted lg:text-lg">Leonexia is a software development company in Quezon City. We build systems, websites and designs for businesses, and we like working with people who care about building them well.</p>
      </header>

      <div aria-hidden="true" className="mt-2 overflow-hidden lg:mt-16">
        <div className="ticker flex w-max items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-9 pr-9 lg:gap-14 lg:pr-14">
              {["Design", "Build", "Grow", "Support"].map((word) => (
                <span key={word} className="flex items-center gap-9 lg:gap-14">
                  <span className="font-display text-[124px] leading-none font-medium tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_rgba(14,43,37,0.22)] lg:text-[200px]">{word}</span>
                  <span className="size-4 rounded-full lg:size-5 bg-lime shadow-[0_0_30px_rgba(154,205,0,0.7)]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className={`${wrap} pt-8 text-center lg:pt-28`}>
        <div className="flex justify-center"><Eyebrow>Open roles</Eyebrow></div>
        <h2 className="mt-6 font-display text-[40px] leading-[1.05] font-light tracking-[-0.04em] lg:text-[72px]">No open roles <Fade>right now.</Fade></h2>
        <p className="mx-auto mt-5 max-w-[600px] text-[15px] leading-[1.7] lg:mt-7 text-body lg:text-lg">Thank you for your interest in Leonexia. We are not hiring for a specific position at the moment, but we are always growing. When a role opens, it will be listed here.</p>
      </section>

      <section className={`${wrap} pt-20 lg:pt-32`}>
        <div className="glass flex flex-col gap-6 rounded-[28px] px-[22px] pt-8 pb-6 lg:gap-10 lg:rounded-[32px] lg:flex-row lg:justify-between lg:p-14">
          <div className="lg:max-w-[520px]">
            <Eyebrow>Who we would love to meet</Eyebrow>
            <h2 className="mt-6 font-display text-[40px] leading-[1.06] font-light tracking-[-0.035em] lg:text-[56px]">Four kinds of <Fade>people.</Fade></h2>
            <p className="mt-6 leading-relaxed text-muted">These are the kinds of people who do well here. A good fit is rarely a job title.</p>
          </div>
          <ol className="border-b border-deep/10 lg:w-[600px]">
            {people.map(([title, text], i) => (
              <li key={title} className="flex gap-5 border-t border-deep/10 py-5">
                <span className="w-6 pt-1.5 font-display text-xs tracking-[0.14em] text-muted">0{i + 1}</span>
                <span><span className="block font-display text-xl lg:text-[22px]">{title}</span><span className="mt-1 block text-sm text-muted">{text}</span></span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} pt-20 pb-[72px] lg:py-32`}>
        <Eyebrow>While you are here</Eyebrow>
        <h2 className="mt-6 font-display text-[40px] leading-[1.04] font-light tracking-[-0.035em] lg:text-[56px]">Get to know <Fade>us.</Fade></h2>
        <ul className="mt-7 grid gap-8 md:grid-cols-3 lg:mt-12 lg:gap-10">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="group block">
                <span className={`relative block h-[170px] rounded-3xl lg:rounded-[28px] lg:h-60 ${link.cover}`}>
                  <span aria-hidden="true" className="absolute right-4 bottom-4 flex size-11 items-center justify-center rounded-full bg-white/85 transition group-hover:bg-lime">↗</span>
                </span>
                <span className="mt-4 block font-display text-[22px] lg:mt-5 lg:text-2xl">{link.title}</span>
                <span className="mt-1.5 block text-[14.5px] text-muted">{link.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
