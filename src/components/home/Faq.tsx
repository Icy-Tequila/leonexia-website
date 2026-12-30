"use client";
import { useState } from "react";
import { Button } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import { faqs } from "@/data/faqs";

type Tab = keyof typeof faqs;
const icons: Record<Tab, string> = {
  General: "M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .8-1 1.7M12 17h.01",
  Design: "M20 4C11 4 5 8 5 14c0 1.5.5 2.5 1.3 3.5L4 20M20 4c0 9-5 14-11 14H6.5",
  Build: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM9.5 12a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0",
  Grow: "M5 20v-7M12 20V4M19 20V9",
};

export function Faq() {
  const [tab, setTab] = useState<Tab>("General");
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="grid-bg px-6 py-14 lg:py-20">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading line1="Frequently" line2="asked questions" className="text-[40px] lg:text-[56px]" />
          <div className="flex flex-col gap-5 lg:items-end lg:text-right">
            <Button href="/contact/" className="min-h-[52px] max-lg:hidden">Got more questions? Contact us</Button>
            <p className="max-w-[360px] text-sm leading-relaxed text-body">A few things you might want to know before getting started.</p>
          </div>
        </div>
        <div className="my-8 h-px bg-linear-to-r from-transparent via-deep/20 to-transparent lg:my-10" />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="grid grid-cols-2 gap-1 lg:w-[220px] lg:grid-cols-1">
            {(Object.keys(faqs) as Tab[]).map((name) => (
              <button key={name} type="button" aria-pressed={name === tab} onClick={() => { setTab(name); setOpen(0); }}
                className={`flex cursor-pointer items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-left text-sm ${name === tab ? "glass" : "border border-transparent"}`}>
                <Icon path={icons[name]} className="size-4 text-green" />
                {name}
              </button>
            ))}
          </div>
          <div className="w-full lg:max-w-[832px]">
            {faqs[tab].map(([question, answer], i) => {
              const isOpen = i === open;
              return (
                <div key={question} className={`mb-2 rounded-[20px] ${isOpen ? "glass" : "border border-transparent"}`}>
                  <h3>
                    <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full cursor-pointer items-center justify-between gap-6 rounded-[20px] px-5 py-5 text-left text-[15px] lg:px-7">
                      {question}
                      <span aria-hidden="true" className="relative size-3.5 shrink-0">
                        <span className="absolute top-1.5 left-0 h-[1.5px] w-3.5 bg-current" />
                        <span className={`absolute top-1.5 left-0 h-[1.5px] w-3.5 bg-current transition-transform ${isOpen ? "" : "rotate-90"}`} />
                      </span>
                    </button>
                  </h3>
                  <div inert={!isOpen} className={`grid transition-[grid-template-rows] duration-500 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="max-w-[700px] px-5 pb-6 text-[13px] leading-relaxed text-body lg:px-7">{answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <Button href="/contact/" className="mt-6 min-h-[52px] w-full lg:hidden">Got more questions? Contact us</Button>
      </div>
    </section>
  );
}
