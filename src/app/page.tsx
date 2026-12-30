import { CaseStudies } from "@/components/home/CaseStudies";
import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { HowWeWork } from "@/components/home/HowWeWork";
import { Industries } from "@/components/home/Industries";
import { Numbers } from "@/components/home/Numbers";

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* The design swaps these two sections on phones and tablets. */}
      <div className="flex flex-col">
        <div className="max-lg:order-2"><Industries /></div>
        <div className="max-lg:order-1"><Numbers /></div>
      </div>
      <CaseStudies />
      <HowWeWork />
      <Faq />
    </>
  );
}
