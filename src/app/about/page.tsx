import type { Metadata } from "next";
import { buttonClass, Button } from "@/components/Button";
import { Eyebrow } from "@/components/home/Eyebrow";
import { Breadcrumbs, Fade, wrap } from "@/components/PageParts";
import { Picture } from "@/components/Picture";
import { SectionHeading } from "@/components/SectionHeading";
import { images } from "@/data/images";
import { contact, proposalHref } from "@/data/site";

export const metadata: Metadata = { title: "About", description: "Leonexia is a software development company in Quezon City, Philippines." };

const journey = [
  { when: "Thesis", text: "A point-of-sale system, built as a school project." },
  { when: "Then", text: "An online store, and the proof we could build for real use." },
  { when: "Nov 2025", text: "Leonexia opens its doors in Quezon City.", big: true },
  { when: "First client", text: "A construction company in Quezon City trusts us with their project." },
  { when: "Referral", text: "A friend of that client sends us an ERP system to build." },
  { when: "Now", text: "Still building systems, one business at a time.", big: true },
];

const team = [
  { name: "The designer", picture: "designer", text: "Shapes how it looks and how it feels to use.", area: "UI/UX design", tilt: "-3deg" },
  { name: "The developer", picture: "developer", text: "Builds it, tests it, and keeps it running.", area: "Development", tilt: "2deg" },
  { name: "The project lead", picture: "lead", text: "Keeps you updated and the work on track.", area: "Planning", tilt: "-1.5deg" },
  { name: "Support", picture: "support", text: "Stays with you after launch.", area: "After launch", tilt: "3deg" },
];

const statement = "mt-[22px] font-display text-[27px] leading-[1.18] font-light tracking-[-0.03em] lg:max-w-[440px] lg:text-[32px]";

// Rising half-circles behind the vision, on small screens.
function Sunrise() {
  return (
    <svg aria-hidden="true" viewBox="0 0 420 260" className="pointer-events-none absolute -right-12 bottom-0 w-[300px] lg:hidden">
      <line x1="0" y1="230" x2="420" y2="230" stroke="#0e2b25" strokeOpacity="0.14" />
      {[50, 90, 130, 170].map((r, i) => <path key={r} className="pulse-ring" d={`M${240 - r} 230A${r} ${r} 0 0 1 ${240 + r} 230`} fill="none" stroke="#1b6b34" strokeOpacity="0.22" style={{ animationDelay: `-${i * 1.2}s` }} />)}
      <circle cx="240" cy="230" r="46" fill="#9acd00" fillOpacity="0.26" />
      <path d="M218 230a22 22 0 0 1 44 0z" fill="#9acd00" />
    </svg>
  );
}

// Slowly pulsing rings behind the mission and vision.
function Rings({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 360 360" className={`pointer-events-none absolute size-[360px] ${className}`}>
      {[40, 80, 120, 160].map((r, i) => <circle key={r} className="pulse-ring" cx="180" cy="180" r={r} fill="none" stroke="#1b6b34" strokeOpacity="0.22" style={{ animationDelay: `-${i * 1.2}s` }} />)}
      <circle cx="180" cy="180" r="26" fill="#9acd00" fillOpacity="0.28" />
      <circle cx="180" cy="180" r="7" fill="#9acd00" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <div className="grid-bg">
      <header className="bg-cover bg-center" style={{ backgroundImage: `url(${images.heroBackground})` }}>
        <div className={`${wrap} min-h-[760px] pt-24 pb-16 lg:min-h-[680px] lg:pb-20 lg:pt-[104px]`}>
          <Breadcrumbs items={[{ label: "About" }]} />
          <SectionHeading as="h1" line1="A Software Development" line2="Company in the Philippines" className="mt-11 text-[44px] sm:text-5xl lg:mt-24 lg:ml-[52px] lg:text-[76px]" />
          <p className="mt-6 max-w-[206px] text-[15px] sm:max-w-[354px] lg:mt-40 leading-relaxed text-body lg:ml-[52px]">We design and build digital solutions that help businesses work smarter, serve their customers better, and create opportunities to grow.</p>
        </div>
      </header>

      <section className={`${wrap} flex flex-col gap-6 pt-10 lg:flex-row lg:items-center lg:gap-20 lg:pt-32`}>
        <Picture src="" alt="Our team at work" label="Team photo coming soon" className="h-[260px] w-full rounded-tr-[48px] rounded-bl-[48px] max-lg:order-2 lg:h-[394px] lg:w-[45%] lg:rounded-tr-[64px] lg:rounded-bl-[64px]" />
        <div className="flex-1 max-lg:contents">
          <div className="max-lg:order-1">
          <Eyebrow>Our Story</Eyebrow>
          <SectionHeading line1="Built for businesses" line2="that are ready to grow" className="mt-4 text-[40px] lg:text-[44px]" />
          </div>
          <div className="grid gap-5 text-sm leading-[1.7] text-body max-lg:order-3 sm:grid-cols-2 sm:gap-10 lg:mt-8">
            <p>Leonexia is a software development company in the Philippines. We help business owners replace manual work, reach more customers, and run their operations from systems built around how they actually work.</p>
            <p>Our team handles the whole journey: planning, UI/UX design, development, and support after launch. You work with the people building your product, see progress every week, and own everything we make for you.</p>
          </div>
        </div>
      </section>

      <section className={`${wrap} pt-20 lg:pt-32`}>
        <div className="glass grid overflow-hidden rounded-[28px] lg:grid-cols-2 lg:rounded-[32px]">
          <div className="relative overflow-hidden px-[26px] pt-8 pb-[120px] lg:min-h-[340px] lg:p-11">
            <Rings className="-right-28 -bottom-28 max-lg:-right-20 max-lg:-bottom-[90px] max-lg:size-[270px]" />
            <div className="relative">
              <Eyebrow>Our mission</Eyebrow>
              <p className={statement}>Turn messy, manual work into <Fade>systems that simply work,</Fade> built around the people who use them.</p>
            </div>
          </div>
          <div className="relative overflow-hidden border-t border-deep/10 px-[26px] pt-8 pb-[120px] lg:border-t-0 lg:border-l lg:p-11">
            <Rings className="-right-24 -bottom-48 max-lg:hidden" />
            <Sunrise />
            <div className="relative">
              <Eyebrow>Our vision</Eyebrow>
              <p className={statement}>A Philippines where every growing business runs on <Fade>software built for the way it works.</Fade></p>
            </div>
          </div>
        </div>
      </section>

      <section className="dark-panel mt-14 border-x-0 py-14 lg:mt-32 lg:py-16">
        <div className={wrap}>
          <p className="font-display text-xs font-medium tracking-[0.14em] text-lime uppercase">Our journey</p>
          <SectionHeading dark line1="From a thesis" line2="to a team." className="mt-5 text-[40px] lg:text-5xl" />
          <ol className="mt-10 grid max-lg:relative max-lg:before:absolute max-lg:before:inset-y-2.5 max-lg:before:left-1.5 max-lg:before:w-px max-lg:before:bg-white/20 lg:mt-14 lg:grid-cols-6">
            {journey.map((step) => (
              <li key={step.when} className="relative pb-[30px] pl-[38px] text-white last:pb-0 lg:border-t lg:border-white/20 lg:pr-7 lg:pb-0 lg:pl-0">
                <span className={`block size-3.5 max-lg:absolute max-lg:top-1 max-lg:left-0 lg:-mt-[7px] rounded-full border-2 ${step.big ? "border-forest bg-lime" : "border-lime bg-night"}`} />
                <p className="font-display text-[22px] lg:mt-6">{step.when}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-white/70 lg:text-[13.5px]">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} pt-14 lg:pt-32`}>
        <Eyebrow>The team</Eyebrow>
        <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading line1="Who you'll" line2="work with." className="text-[40px] lg:text-5xl" />
          <p className="max-w-[360px] text-[14.5px] leading-relaxed text-body">A small team, so you talk to the people actually building your product.</p>
        </div>
        <ul className="relative mt-9 grid gap-10 max-sm:before:absolute max-sm:before:-top-3 max-sm:before:bottom-14 max-sm:before:left-1/2 max-sm:before:w-px max-sm:before:bg-[#b9c1be] sm:mt-12 sm:grid-cols-2 sm:gap-7 lg:grid-cols-4">
          {team.map((person, i) => (
            <li key={person.name} className="hang relative w-full max-w-[300px] justify-self-center rounded-[26px] bg-white lg:max-w-none p-3.5 pb-5 shadow-[0_28px_50px_-26px_rgba(14,43,37,0.3)]" style={{ "--tilt": person.tilt } as React.CSSProperties}>
              <span aria-hidden="true" className="absolute -top-3 left-1/2 h-[22px] w-4 -translate-x-1/2 rounded-md bg-linear-to-b from-[#d3d9d6] to-[#b3bbb8] shadow-sm lg:hidden" />
              <p className="flex justify-between px-1 pb-2.5 font-display text-[10px] font-medium tracking-[0.14em] text-muted uppercase"><span>Leonexia · Team</span><span>0{i + 1}</span></p>
              <img src={`/images/team/${person.picture}.svg`} alt="" loading="lazy" width={242} height={196} className="w-full rounded-[18px]" />
              <div className="px-1.5 pt-4">
                <h3 className="font-display text-2xl font-medium tracking-[-0.02em]">{person.name}</h3>
                <p className="mt-2 min-h-11 text-[13.5px] leading-relaxed text-muted">{person.text}</p>
                <p className="mt-3.5 flex items-center gap-2 border-t border-deep/10 pt-3.5 font-display text-[10px] font-medium tracking-[0.14em] text-green uppercase"><span className="size-1.5 rounded-full bg-lime" />{person.area}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} grid gap-5 pt-14 pb-14 lg:grid-cols-2 lg:py-32`}>
        <div className="max-lg:glass rounded-[28px] px-[26px] py-8 lg:p-10">
          <Eyebrow>For businesses</Eyebrow>
          <h2 className="mt-5 font-display text-[30px] leading-[1.1] font-light tracking-[-0.025em] lg:text-[34px]">Have a system in mind?</h2>
          <p className="mt-3.5 max-w-[440px] text-[14.5px] leading-relaxed text-body">Tell us what is slowing your team down. We will say plainly whether software can help.</p>
          <Button href={proposalHref} className="mt-6 max-sm:w-full lg:mt-7">Request a Proposal</Button>
        </div>
        <div className="glass rounded-[28px] px-[26px] py-8 lg:p-10">
          <Eyebrow>For builders</Eyebrow>
          <h2 className="mt-5 font-display text-[30px] leading-[1.1] font-light tracking-[-0.025em] lg:text-[34px]">Want to build with us?</h2>
          <p className="mt-3.5 max-w-[440px] text-[14.5px] leading-relaxed text-body">Designers, developers and writers who like useful work are always welcome to say hello.</p>
          <a href={`mailto:${contact.email}`} className={`${buttonClass("secondary")} mt-7 max-w-full !whitespace-normal break-all`}>{contact.email} ↗</a>
        </div>
      </section>
    </div>
  );
}
