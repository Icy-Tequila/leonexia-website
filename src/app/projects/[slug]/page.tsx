import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/home/Eyebrow";
import { Breadcrumbs, Fade, bigTitle, wrap } from "@/components/PageParts";
import { Dashboard, DriverPhone, WeeklyReport } from "@/components/projects/FleetMockups";
import { ProjectArt } from "@/components/projects/ProjectArt";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reader, ReaderBar, ReaderDock, ReaderNav } from "@/components/Reader";
import { caseStudies } from "@/data/caseStudies";
import { work } from "@/data/projects";
import { proposalHref } from "@/data/site";

// The site is built ahead of time, so list every case study page here.
export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return caseStudies.find((study) => study.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = await find(params);
  return { title: study?.name, description: study?.summary };
}

function Chapter({ id, number, label, title, children }: { id: string; number: string; label: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id} data-read={id} className="scroll-mt-6">
      <p className="flex items-center gap-3.5 font-display text-xs font-medium tracking-[0.14em] text-green uppercase">
        <span className="text-muted">{number}</span><span className="h-px w-6 bg-green" />{label}
      </p>
      <h2 className="mt-5 font-display text-[30px] leading-[1.14] font-light tracking-[-0.035em] lg:text-[44px]">{title}</h2>
      <div className="mt-3.5 space-y-3.5 text-[15px] leading-[1.75] text-body lg:mt-4 lg:space-y-4 lg:text-base lg:leading-relaxed">{children}</div>
    </div>
  );
}

function Figures({ items, columns }: { items: string[][]; columns: string }) {
  return (
    <dl className={`grid gap-x-4 gap-y-6 rounded-3xl border border-white/70 bg-white/85 px-[22px] py-6 lg:gap-7 lg:p-8 shadow-[0_24px_60px_-28px_rgba(14,43,37,0.35)] ${columns}`}>
      {items.map(([figure, label]) => (
        <div key={label} className="flex flex-col-reverse">
          <dt className="mt-2.5 text-[13.5px] leading-normal text-muted">{label}</dt>
          <dd className="font-display text-[40px] leading-none font-light tracking-[-0.04em] lg:text-[56px]"><Fade>{figure}</Fade></dd>
        </div>
      ))}
    </dl>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const study = await find(params);
  if (!study) notFound();
  const toc = [["problem", "The problem"], ["idea", "The idea"], ["built", "How we built it"], ["result", "The result"]];

  const parts = toc.map(([id, label]) => ({ id, label }));
  const points = study.result.figures.map(([figure, text]) => ({ figure, text, part: "result" }));
  const others = work.filter((project) => project.slug !== study.slug).slice(0, 3);

  return (
    <Reader parts={parts}>
    <div className="grid-bg flex flex-col">
      <header className={`${wrap} pt-24 lg:pt-[104px] lg:text-center`}>
        <Breadcrumbs items={[{ label: "Projects", href: "/projects/" }, { label: study.name }]} />
        <p className="mt-7 inline-block rounded-md lg:mt-10 border border-deep/20 px-2.5 py-1 font-display text-[11.5px] font-medium tracking-[0.14em] text-body uppercase">Case study · {study.category}</p>
        <h1 className={`${bigTitle} mt-5 lg:mt-7`}>{study.title[0]} <Fade>{study.title[1]}</Fade></h1>
        <p className="mx-auto mt-5 max-w-[560px] text-[15px] leading-relaxed text-muted lg:mt-6 lg:text-lg">{study.summary}</p>
        <p className="mx-auto mt-4 max-w-[560px] rounded-xl bg-lime-tint px-4 py-2 text-[13px] text-forest">This is a sample case study. The story, screens and figures are examples, not real results.</p>
      </header>

      <div className={`${wrap} pt-5 pb-7 lg:pt-16 lg:pb-0`}>
        <div className="flex h-[230px] items-center justify-center gap-[3%] overflow-hidden rounded-[22px] lg:h-auto bg-linear-to-b from-[#4f7a86] to-[#0f2a2e] p-4 sm:p-10 lg:rounded-[40px] lg:p-[70px]">
          <Dashboard className="w-[75%] drop-shadow-2xl" />
          <DriverPhone className="w-[19%] drop-shadow-2xl" />
        </div>
      </div>

      <ReaderBar label="Show one part of the story" />

      <section className={`${wrap} flex flex-col gap-12 pt-8 lg:flex-row lg:items-start lg:justify-between lg:pt-24`}>
        <nav aria-label="Contents" className="hidden lg:sticky lg:top-6 lg:block lg:w-[200px]">
          <p className="mb-4 font-display text-[11px] font-medium tracking-[0.14em] text-muted uppercase">Contents</p>
          {toc.map(([id, label], i) => (
            <a key={id} href={`#${id}`} className="flex gap-3 border-t border-deep/10 py-2.5 text-sm text-muted hover:text-ink"><span className="w-5 text-[11px]">0{i + 1}</span>{label}</a>
          ))}
        </nav>

        <div className="min-w-0 space-y-12 lg:w-[660px] lg:space-y-20">
          <Chapter id="problem" number="01" label="The problem" title={study.problem.title}>
            {study.problem.text.map((text) => <p key={text}>{text}</p>)}
          </Chapter>
          <div data-read="problem" className="max-lg:!-mt-6">
            <div className="max-lg:hidden"><Eyebrow>Where they started</Eyebrow></div>
            <div className="lg:mt-7"><Figures items={study.before} columns="grid-cols-2 sm:grid-cols-3" /></div>
          </div>
          <Chapter id="idea" number="02" label="The idea" title={study.idea.title}>
            {study.idea.text.map((text) => <p key={text}>{text}</p>)}
            <ul className="flex flex-wrap gap-2.5">
              {study.idea.tags.map((tag) => <li key={tag} className="rounded-full border border-deep/10 bg-white/70 px-4 py-1.5 text-[12.5px]">{tag}</li>)}
            </ul>
          </Chapter>
        </div>

        <aside className="glass rounded-3xl p-7 max-lg:hidden lg:w-[300px]">
          <p className="mb-3 font-display text-xs font-medium tracking-[0.14em] text-green uppercase">Project details</p>
          <dl>
            {study.details.map(([term, value]) => (
              <div key={term} className="flex justify-between gap-4 border-t border-deep/10 py-3.5">
                <dt className="font-display text-[11px] font-medium tracking-[0.14em] text-muted uppercase">{term}</dt>
                <dd className="text-right text-sm">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <div className={`${wrap} pt-12 max-lg:order-1 lg:pt-16`}>
        <div className="lg:rounded-[36px] lg:border lg:border-deep/10 lg:bg-linear-135 lg:from-white lg:to-[#eaf1ed] lg:p-14">
          <Eyebrow>The screens</Eyebrow>
          <div tabIndex={0} role="group" aria-label="Project screens" className="mt-5 grid items-end gap-8 max-md:-mx-6 max-md:flex max-md:items-start max-md:snap-x max-md:snap-mandatory max-md:scroll-px-6 max-md:gap-3.5 max-md:overflow-x-auto max-md:px-6 max-md:[scrollbar-width:none] md:grid-cols-[630fr_167fr_328fr] lg:mt-8">
            {[["Dispatch board", <Dashboard key="d" className="w-full drop-shadow-xl" />], ["Driver app", <DriverPhone key="p" className="mx-auto w-full max-w-[104px] drop-shadow-xl md:max-w-[200px]" />], ["Weekly report", <WeeklyReport key="r" className="w-full drop-shadow-xl" />]].map(([label, screen]) => (
              <figure key={String(label)} className={`max-md:shrink-0 max-md:snap-start ${label === "Driver app" ? "max-md:w-[104px]" : "max-md:w-[250px]"}`}>
                {screen}
                <figcaption className="mt-4 font-display text-xs tracking-[0.14em] text-muted uppercase">{label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <div className={`${wrap} pt-12 lg:pt-24`}>
        <div className="space-y-12 lg:mx-auto lg:w-[660px] lg:space-y-20">
          <Chapter id="built" number="03" label="How we built it" title="Designed, built and kept running.">
            <p>One small team handled it end to end, so nothing got lost between design and code.</p>
            <ol className="border-b border-deep/10">
              {study.build.map(([title, text], i) => (
                <li key={title} className="flex gap-5 border-t border-deep/10 py-5">
                  <span className="w-6 font-display text-xs tracking-[0.14em] text-muted">0{i + 1}</span>
                  <span><span className="block font-display text-[22px] text-ink">{title}</span><span className="mt-1 block text-sm text-muted">{text}</span></span>
                </li>
              ))}
            </ol>
          </Chapter>
          <Chapter id="result" number="04" label="The result" title={study.result.title}>
            <p>{study.result.text}</p>
            <Figures items={study.result.figures} columns="sm:grid-cols-2" />
          </Chapter>
        </div>
      </div>

      <ReaderNav />

      <div className={`${wrap} pt-10 max-lg:order-2 lg:pt-28`}>
        <div className="dark-panel flex flex-col gap-5 rounded-[28px] px-6 py-[30px] lg:gap-8 text-white lg:flex-row lg:items-end lg:justify-between lg:rounded-[40px] lg:p-[72px]">
          <div>
            <p className="font-display text-xs font-medium tracking-[0.14em] text-lime uppercase">Start a project</p>
            <h2 className="mt-5 font-display text-[30px] leading-[1.14] font-light tracking-[-0.03em] lg:text-[72px] lg:tracking-[-0.04em]">Need one <span className="lg:text-lime">like this?</span></h2>
            <p className="mt-3 text-sm text-white/80 lg:mt-5 lg:text-base">Tell us how your team works and we will plan it with you.</p>
          </div>
          <Button href={proposalHref} variant="lime" className="lg:hidden">Request a Proposal</Button>
          <Button href={proposalHref} variant="onDark" className="max-lg:hidden">Request a Proposal</Button>
        </div>
      </div>

      <section className={`${wrap} pt-10 pb-14 max-lg:order-3 lg:py-32`}>
        <div className="flex items-center justify-between gap-4 lg:hidden">
          <Eyebrow>More projects</Eyebrow>
          <Link href="/projects/" className="flex min-h-11 items-center text-sm font-semibold text-green">All projects</Link>
        </div>
        <ul className="mt-2 lg:hidden">
          {others.map((project) => (
            <li key={project.name} className="flex items-center gap-4 border-t border-deep/10 py-3.5">
              <ProjectArt name={project.art} className="h-16 w-[84px] shrink-0 rounded-[14px]" />
              <span>
                <span className="block font-display text-lg">{project.name}</span>
                <span className="mt-1 block text-[13px] leading-snug text-muted">{project.description}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-end justify-between gap-6 max-lg:hidden">
          <div>
            <Eyebrow>Keep exploring</Eyebrow>
            <h2 className="mt-5 font-display text-4xl font-light tracking-[-0.035em] lg:text-[56px]">More <Fade>projects.</Fade></h2>
          </div>
          <Link href="/projects/" className="rounded-full border border-deep/15 bg-white/70 px-6 py-3 text-sm font-medium">All projects ↗</Link>
        </div>
        <ul className="mt-12 grid gap-10 max-lg:hidden md:grid-cols-3">
          {others.map((project) => (
            <li key={project.name}><ProjectCard project={project} /></li>
          ))}
        </ul>
      </section>
    </div>
    <ReaderDock details={study.details} pointsName="Key results" pointsHint="Tap a result to read the story behind it." points={points} />
    </Reader>
  );
}
