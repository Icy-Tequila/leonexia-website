"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { ConstructionDemo } from "@/components/demos/ConstructionDemo";
import { FinanceDemo } from "@/components/demos/FinanceDemo";
import { FoodDemo } from "@/components/demos/FoodDemo";
import { HealthcareDemo } from "@/components/demos/HealthcareDemo";
import { LogisticsDemo } from "@/components/demos/LogisticsDemo";
import { ManufacturingDemo } from "@/components/demos/ManufacturingDemo";
import { RealEstateDemo } from "@/components/demos/RealEstateDemo";
import { RetailDemo } from "@/components/demos/RetailDemo";
import { TechnologyDemo } from "@/components/demos/TechnologyDemo";
import { TravelDemo } from "@/components/demos/TravelDemo";
import { Picture } from "@/components/Picture";
import { SectionHeading } from "@/components/SectionHeading";
import { images } from "@/data/images";
import { industries } from "@/data/industries";
import { proposalHref } from "@/data/site";
import { onIndustryPicked } from "@/lib/pickIndustry";
import { Eyebrow } from "./Eyebrow";

// Same order as the list in data/industries.ts.
const demos = [FinanceDemo, HealthcareDemo, RetailDemo, ManufacturingDemo, LogisticsDemo, ConstructionDemo, TravelDemo, TechnologyDemo, FoodDemo, RealEstateDemo];
// Softly fades the bottom of the phone picture into the page.
const fade = "[mask-image:linear-gradient(180deg,#000_60%,transparent_97%)]";
const arrow = "flex size-13 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#d9dedc] bg-white text-green lg:hidden";

export function Industries() {
  const [index, setIndex] = useState(0);
  useEffect(() => onIndustryPicked(setIndex), []);

  const industry = industries[index];
  const Demo = demos[index];
  const step = (by: number) => setIndex((index + by + industries.length) % industries.length);

  return (
    <section id="solutions" className="grid-bg px-6 py-18 lg:py-20">
      <div className="mx-auto grid max-w-[1280px] gap-8 lg:grid-cols-[340px_1fr] xl:grid-cols-[340px_1fr_340px]">
        <div className="flex flex-col">
          <Eyebrow>Solutions by Industry</Eyebrow>
          <SectionHeading line1="Industries" line2="We Serve." className="mt-4 text-[40px] lg:text-[76px]" />

          <div className="relative mt-8 flex lg:mt-auto">
            <ul className="relative z-10 grid w-[170px] shrink-0 lg:w-full lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-5 lg:gap-x-7">
              {industries.map((item, i) => (
                <li key={item.name}>
                  <button type="button" aria-pressed={i === index} onClick={() => setIndex(i)}
                    className={`group flex w-full cursor-pointer items-center gap-3 py-2.5 text-left text-[15px] transition-colors hover:text-green ${i === index ? "font-semibold text-green" : ""}`}>
                    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-0.5">
                      <path d="M3 3l8 8M11 5v6H5" fill="none" stroke="#9acd00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
            <Picture src={images.industryPhone} alt="" label="Phone picture to come" className={`pointer-events-none absolute top-8 -right-8 w-[68%] max-w-[340px] lg:hidden ${fade}`} />
          </div>
          <Button href={proposalHref} className="mt-8 min-h-[52px] max-lg:hidden">Request a Proposal</Button>
        </div>

        <Picture src={images.industryPhone} alt="" label="Phone picture to come" className={`mx-auto w-full max-w-[560px] self-center max-xl:hidden ${fade}`} />

        <div className="flex flex-col items-center gap-8 md:max-lg:flex-row md:max-lg:items-start md:max-lg:justify-between">
          <div className="w-full max-w-[340px] lg:min-h-[270px]" aria-live="polite">
            <h3 className="flex items-center gap-2.5 font-display text-[26px] font-medium">
              <span className="size-2 rounded-full bg-lime" />
              {industry.name}
            </h3>
            <p className="mt-3.5 text-sm leading-relaxed text-body">{industry.description}</p>
            <p className="mt-4 text-xs font-medium text-[#6d9200]">{industry.systems.join(" | ")}</p>
          </div>
          <div className="flex w-full max-w-[340px] flex-col gap-2">
            <Demo key={industry.name} />
            <p className="text-center text-[11px] text-muted">Sample app. Nothing is sent or saved.</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 lg:hidden">
          <button type="button" aria-label="Previous industry" className={arrow} onClick={() => step(-1)}>←</button>
          <Button href={proposalHref} className="min-h-[52px]">Request a Proposal</Button>
          <button type="button" aria-label="Next industry" className={arrow} onClick={() => step(1)}>→</button>
        </div>
      </div>
    </section>
  );
}
