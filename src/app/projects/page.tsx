import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/home/Eyebrow";
import { Breadcrumbs, Fade, bigTitle, wrap } from "@/components/PageParts";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { ProjectRing } from "@/components/projects/ProjectRing";
import { proposalHref } from "@/data/site";

export const metadata: Metadata = { title: "Projects", description: "A look at the kinds of systems, sites and designs Leonexia builds." };

export default function ProjectsPage() {
  return (
    <div className="grid-bg">
      <header className={`${wrap} pt-24 text-center lg:pt-[104px]`}>
        <Breadcrumbs items={[{ label: "Projects" }]} />
        <p className="mt-10 inline-block rounded-md border border-deep/20 px-2.5 py-1 font-display text-[11.5px] font-medium tracking-[0.14em] text-body uppercase lg:hidden">Projects</p>
        <h1 className={`${bigTitle} mt-6 lg:mt-10`}>Built for businesses<br /><Fade>like yours.</Fade></h1>
        <p className="mx-auto mt-6 max-w-[300px] text-[15px] sm:max-w-[520px] lg:mt-7 lg:text-[17px] leading-relaxed text-muted">A look at the systems, sites and designs we&apos;ve shipped from Quezon City.</p>
        <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:justify-center sm:gap-3 lg:mt-8">
          <Button href={proposalHref}>Request a Proposal</Button>
          <Button href="#projects" variant="secondary">See the projects</Button>
        </div>
      </header>
      <ProjectRing />
      <section id="projects" className={`${wrap} scroll-mt-6 pt-10 pb-14 lg:pt-28 lg:pb-36`}>
        <ProjectGrid heading={
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <h2 className="mt-5 font-display text-[40px] leading-[1.04] font-light tracking-[-0.035em] lg:text-[64px]">Recent <Fade>projects.</Fade></h2>
          </div>
        } />
      </section>
    </div>
  );
}
