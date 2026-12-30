import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/home/Eyebrow";
import { Breadcrumbs, Fade, bigTitle, wrap } from "@/components/PageParts";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceList } from "@/components/services/ServiceList";
import { BuildCard, DesignCard, GrowCircles, GrowthChart, Layers, WireframeToScreen } from "@/components/services/Visuals";
import { serviceGroups } from "@/data/services";
import { proposalHref } from "@/data/site";

export const metadata: Metadata = { title: "Services", description: "UI/UX and web design, apps and business systems, automation, SEO and marketing." };

const chapters = [
  {
    lines: ["Shape the", "experience."],
    intro: "Clear, good-looking design your customers understand at a glance.",
    summary: "Clear screens, sharp sites and a brand people recognize.",
    cover: "bg-[radial-gradient(90%_80%_at_85%_70%,#9acd00,transparent_70%),radial-gradient(100%_90%_at_20%_100%,#1b6b34,transparent_65%),linear-gradient(#ddebc4,#ddebc4)]",
    Card: DesignCard,
    Visual: () => <div className="glass overflow-hidden rounded-[36px] py-4"><WireframeToScreen /></div>,
  },
  {
    lines: ["Turn ideas into", "working software."],
    intro: "Practical tools that run smoothly and keep running.",
    summary: "Websites, apps and business systems that run smoothly.",
    cover: "bg-linear-to-b from-[#5c7f8e] via-[#2f5560] to-[#0f2a2e]",
    Card: BuildCard,
    Visual: Layers,
  },
  {
    lines: ["Reach the", "right people."],
    intro: "Be easy to find and easy to choose.",
    summary: "Search, social and campaigns that bring in customers.",
    cover: "bg-[radial-gradient(60%_40%_at_25%_25%,#2e7d45,transparent_70%),radial-gradient(50%_40%_at_30%_90%,#9acd00,transparent_70%),linear-gradient(#17402a,#17402a)]",
    Card: GrowCircles,
    Visual: GrowthChart,
  },
];

const steps = [
  ["Talk", "A short call to learn how your business works and what you need."],
  ["Plan", "A clear scope, timeline and price. No surprises later."],
  ["Make", "Weekly updates and working previews you can click through."],
  ["Launch", "We go live together, then stay for support."],
];

export default function ServicesPage() {
  return (
    <div className="grid-bg">
      <header className={`${wrap} pt-24 lg:pt-[104px]`}>
        <Breadcrumbs items={[{ label: "Services" }]} />
        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <h1 className={bigTitle}>Design it.<br className="lg:hidden" /> Build it.<br /><Fade>Grow it.</Fade></h1>
          <div className="lg:w-[400px] lg:pt-2.5">
            <p className="leading-relaxed text-muted">One team from first sketch to first customer. Clear design, software that works, and a way for people to find it.</p>
            <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:gap-3">
              <Button href={proposalHref}>Request a Proposal</Button>
              <Button href="#process" variant="secondary">Our process</Button>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-6">
          {serviceGroups.map((group, i) => {
            const { cover, summary, Card } = chapters[i];
            return (
              <Link key={group.name} href={`#${group.name.toLowerCase()}`} className="group block">
                <div aria-hidden="true" className={`relative h-[340px] overflow-hidden rounded-3xl md:h-[300px] md:rounded-[28px] transition duration-500 group-hover:-translate-y-1.5 lg:h-[470px] ${cover}`}>
                  <Card />
                </div>
                <h2 className="mt-5 font-display text-lg">{group.name}</h2>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{summary}</p>
              </Link>
            );
          })}
        </div>
      </header>

      {serviceGroups.map((group, i) => {
        const { lines, intro, Visual } = chapters[i];
        return (
          <section key={group.name} id={group.name.toLowerCase()} className={`${wrap} flex scroll-mt-6 flex-col gap-6 pt-[72px] lg:flex-row lg:items-start lg:gap-20 lg:pt-32`}>
            <div className="max-lg:contents lg:sticky lg:top-6 lg:w-[44%] lg:shrink-0 lg:space-y-6 lg:border-r lg:border-deep/10 lg:pr-8">
              <div>
                <p className="font-display text-[88px] leading-[0.9] font-light tracking-[-0.05em] text-[#8e9a94] lg:text-6xl" aria-hidden="true">0{i + 1}</p>
                <div className="mt-4"><Eyebrow>{group.name}</Eyebrow></div>
                <SectionHeading line1={lines[0]} line2={lines[1]} className="mt-4 text-[40px] lg:text-[44px]" />
                <p className="mt-5 max-w-[470px] text-[15px] lg:text-[17px] leading-relaxed text-body">{intro}</p>
              </div>
              <div className="max-w-[460px] max-lg:order-last"><Visual /></div>
            </div>
            <div className="min-w-0 flex-1"><ServiceList services={group.services} /></div>
          </section>
        );
      })}

      <section id="process" className={`${wrap} scroll-mt-6 pt-[72px] lg:pt-32 lg:text-center`}>
        <div className="flex lg:justify-center"><Eyebrow>How we work</Eyebrow></div>
        <h2 className="mt-5 font-display text-[40px] leading-[1.04] font-light tracking-[-0.03em] lg:text-[64px]">From hello <Fade>to launch.</Fade></h2>
        <ol className="mt-10 grid text-left max-lg:relative max-lg:before:absolute max-lg:before:inset-y-2 max-lg:before:left-1.5 max-lg:before:w-px max-lg:before:bg-deep/15 lg:mt-20 lg:grid-cols-4 lg:gap-10">
          {steps.map(([title, text], i) => (
            <li key={title} className="relative pb-9 pl-9 last:pb-0 lg:border-t lg:border-deep/15 lg:pt-6 lg:pb-0 lg:pl-0">
              <span aria-hidden="true" className="absolute top-0.5 left-0 size-[13px] rounded-full border-2 border-green bg-paper shadow-[0_0_0_4px_rgba(154,205,0,0.22)] lg:hidden" />
              <p className="font-display text-xs font-medium tracking-[0.14em] text-muted">0{i + 1}</p>
              <p className="mt-2.5 font-display text-[26px] leading-tight lg:text-[28px]">{title}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-body">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${wrap} pt-20 pb-14 lg:py-32`}>
        <div className="dark-panel flex flex-col gap-8 rounded-[28px] px-[22px] pt-8 pb-[22px] lg:gap-10 lg:rounded-[40px] lg:flex-row lg:items-center lg:justify-between lg:p-[72px]">
          <div className="lg:max-w-[480px]">
            <p className="font-display text-xs font-medium tracking-[0.14em] text-lime uppercase">Proof</p>
            <SectionHeading dark line1="Built for real" line2="businesses." className="mt-5 text-4xl lg:text-[60px]" />
            <p className="mt-6 leading-relaxed text-white/80">Practical software for clinics, stores, fleets and finance teams. See how it comes together.</p>
            <dl className="mt-7 flex justify-between gap-2.5 text-white lg:mt-10 lg:justify-start lg:gap-7">
              {[["5", "Projects completed"], ["4", "Industries served"], ["15", "Services & solutions"]].map(([number, label]) => (
                <div key={label} className="flex flex-col-reverse not-first:border-l not-first:border-lime/50 not-first:pl-3 lg:not-first:border-l-0 lg:not-first:pl-0">
                  <dt className="mt-2 max-w-24 text-[13px] leading-snug text-[#a9b2ae]">{label}</dt>
                  <dd className="font-display text-[38px] leading-none font-light lg:text-5xl">{number}<sup className="text-xl text-lime">+</sup></dd>
                </div>
              ))}
            </dl>
          </div>
          <Link href="/projects/fleet-tracker/" className="group relative block text-white lg:w-[520px]">
            <img src="/images/project-fleet.webp" alt="" loading="lazy" className="h-60 w-full rounded-[22px] object-cover sm:h-[330px] lg:rounded-3xl" />
            <span aria-hidden="true" className="absolute inset-0 rounded-[22px] bg-linear-to-b from-night/10 via-night/80 via-55% to-night/95 lg:hidden" />
            <p className="flex items-end justify-between gap-4 max-lg:absolute max-lg:inset-x-5 max-lg:bottom-5 lg:mt-5 lg:items-center">
              <span><span className="font-semibold">Fleet Tracker</span> <span className="ml-2 rounded-full border border-white/30 px-2 py-0.5 text-[11px]">Sample</span><span className="mt-2 block text-[13px] leading-normal text-white/80 lg:hidden">Real-time routes and delivery tracking for growing logistics teams.</span></span>
              <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-ink transition group-hover:bg-lime">↗</span>
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
