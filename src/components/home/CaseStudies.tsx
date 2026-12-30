import Link from "next/link";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/projects";
import { Eyebrow } from "./Eyebrow";

// With a mouse on a big screen the text appears on hover. On touch screens it is always visible,
// and it also stays visible while a project has no picture yet.
const onHover = "transition duration-500 lg:[@media(hover:hover)]:opacity-0 lg:group-hover:!opacity-100 lg:group-focus-visible:!opacity-100";

export function CaseStudies() {
  return (
    <section className="bg-white pt-14 lg:pt-32">
      <div className="flex flex-col gap-6 px-6 lg:flex-row lg:items-end lg:justify-between lg:px-20">
        <div>
          <Eyebrow>Case Studies</Eyebrow>
          <SectionHeading line1="Software projects that" line2="move businesses forward" className="mt-4 text-[34px] sm:text-[40px] lg:text-[56px]" />
        </div>
        <div className="flex flex-col gap-5 lg:w-[340px]">
          <Button href="/projects/" variant="secondary" className="min-h-[52px]">View More Projects</Button>
          <p className="text-sm leading-relaxed text-body">Explore the digital solutions we&apos;ve built to help businesses grow, improve, and move forward.</p>
        </div>
      </div>

      <ul className="mt-10 grid gap-4 px-6 pb-14 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-2 lg:px-0 lg:pb-0">
        {projects.map((project, i) => {
          const reveal = project.image ? onHover : "";
          return (
          <li key={project.name} className={i > 2 ? "max-md:hidden" : ""}>
            {/* Fleet Tracker has a case study page. The other panels open the Projects page. */}
            <Link href={project.name === "Fleet Tracker" ? "/projects/fleet-tracker/" : "/projects/"} className="group relative flex h-[232px] flex-col justify-end overflow-hidden rounded-[22px] bg-linear-135 from-[#5f7a6e] to-[#24382f] bg-cover bg-center p-5 text-white md:h-[320px] lg:aspect-[474/537] lg:h-auto lg:rounded-none lg:p-8"
              style={project.image ? { backgroundImage: `url(${project.image})` } : undefined}>
              <span className={`absolute inset-0 bg-linear-to-b from-transparent to-black/75 ${reveal}`} />
              {project.sample && <span className="absolute top-4 left-4 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-ink">Sample</span>}
              <span className={`relative font-display text-[22px] leading-tight lg:text-[32px] ${reveal}`}>{project.name}</span>
              <span className={`relative mt-2 max-w-[300px] text-[13px] leading-relaxed text-white/85 ${reveal}`}>{project.description}</span>
              <span className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full border border-white/50 bg-black/35 backdrop-blur-md transition group-hover:text-lime lg:top-auto lg:right-7 lg:bottom-7 lg:size-12">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </Link>
          </li>
          );
        })}
      </ul>
    </section>
  );
}
