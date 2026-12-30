"use client";

import { useEffect, useRef, useState } from "react";
import { promises, steps, type Question } from "@/data/proposal";
import { checkEmail, checkName, checkPhone } from "@/lib/checks";
import { buttonClass } from "./Button";
import { Field } from "./Field";
import { NotSent } from "./NotSent";

// The "Request a Proposal" pop-up. Any link whose address ends in #proposal opens it.
// It does NOT send anything yet. The last step says so plainly and keeps the answers.
// Answers also stay if the visitor closes the pop-up and opens it again.

const noDetails = { name: "", company: "", email: "", phone: "" };

export function ProposalDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [details, setDetails] = useState(noDetails);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [openList, setOpenList] = useState("");
  const [notSent, setNotSent] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [showBooking, setShowBooking] = useState(false);

  useEffect(() => {
    const open = () => {
      // Close the phone menu (or any other panel) first.
      document.querySelectorAll("dialog[open]").forEach((other) => other !== dialog.current && (other as HTMLDialogElement).close());
      if (!dialog.current!.open) dialog.current!.showModal();
      dialog.current!.focus();
    };
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a[href$='#proposal']");
      if (!link || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      open();
    };
    if (window.location.hash === "#proposal") open();
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  // Make sure the "not sent" message is on screen, not hidden behind the buttons.
  useEffect(() => {
    if (notSent) dialog.current!.querySelector("[data-notice]")!.scrollIntoView({ block: "center" });
  }, [notSent]);

  const current = steps[step];
  const last = step === steps.length - 1;

  const goTo = (next: number) => {
    setStep(next);
    setErrors({});
    setOpenList("");
    setNotSent(false);
    setTimeout(() => heading.current?.focus(), 0);
  };

  const choose = (question: Question, option: string) => {
    const chosen = answers[question.id] ?? [];
    const next = !question.many ? [option] : chosen.includes(option) ? chosen.filter((x) => x !== option) : [...chosen, option];
    setAnswers({ ...answers, [question.id]: next });
    setErrors({ ...errors, [question.id]: "" });
    setNotSent(false);
    if (!question.many) {
      setOpenList("");
      document.getElementById(`pick-${question.id}`)?.focus();
    }
  };

  const setDetail = (name: keyof typeof noDetails) => (value: string) => {
    setDetails({ ...details, [name]: value });
    setErrors({ ...errors, [name]: "" });
    setNotSent(false);
  };

  const next = () => {
    const found: Record<string, string> = {};
    if (last) {
      found.name = checkName(details.name);
      found.email = checkEmail(details.email);
      found.phone = checkPhone(details.phone, true);
    }
    current.questions.forEach((question) => {
      if (!answers[question.id]?.length) found[question.id] = question.many ? "Please pick at least one." : "Please pick one.";
    });
    setErrors(found);
    setOpenList("");
    const firstWrong = Object.keys(found).find((key) => found[key]);
    if (firstWrong) {
      setNotSent(false);
      const field = dialog.current!.querySelector<HTMLElement>(`#pick-${firstWrong}, [name="${firstWrong}"]`);
      field?.focus();
    } else if (last) setNotSent(true);
    else goTo(step + 1);
  };

  const detail = (name: keyof typeof noDetails) => ({ name, idPrefix: "proposal", value: details[name], error: errors[name], onChange: setDetail(name) });

  const picker = (question: Question) => {
    const chosen = answers[question.id] ?? [];
    const open = openList === question.id;
    const error = errors[question.id];
    return (
      <div key={question.id} className="relative">
        <p id={`label-${question.id}`} className="mb-2 text-sm lg:text-[15px]">{question.label}</p>
        <button type="button" id={`pick-${question.id}`} aria-expanded={open} aria-labelledby={`label-${question.id} pick-${question.id}`}
          aria-describedby={error ? `error-${question.id}` : undefined}
          onClick={() => setOpenList(open ? "" : question.id)}
          className={`flex min-h-[50px] w-full cursor-pointer items-center gap-3 rounded-[14px] border bg-white px-4 py-2.5 text-left text-sm shadow-[0_14px_34px_-22px_rgba(14,43,37,0.35)] lg:min-h-11 lg:rounded-xl lg:text-[13px] ${error ? "border-[#c0562b]" : open ? "border-green" : "border-deep/10"}`}>
          <span className={`flex-1 ${chosen.length ? "text-ink" : "text-muted"}`}>{chosen.length ? chosen.join(", ") : question.placeholder}</span>
          <span aria-hidden="true" className={`text-muted transition ${open ? "rotate-180" : ""}`}>⌄</span>
        </button>
        {error && <p id={`error-${question.id}`} className="mt-1.5 text-[12.5px] text-[#a8431c]">{error}</p>}

        {open && (
          <>
            {/* Clicking outside the list closes it. */}
            <div aria-hidden="true" onClick={() => setOpenList("")} className="fixed inset-0 z-10 max-md:bg-night/40" />
            {/* A panel from the bottom on phones, a drop-down list on larger screens. */}
            <div className="z-20 overflow-y-auto border border-white bg-paper p-1.5 shadow-[0_24px_60px_-28px_rgba(14,43,37,0.45)] max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:max-h-[86%] max-md:rounded-t-[28px] max-md:px-6 max-md:pt-5 max-md:pb-6 md:absolute md:inset-x-0 md:top-full md:mt-1.5 md:max-h-60 md:rounded-[14px] md:bg-white">
              <p className="font-display text-[19px] leading-tight md:hidden">{question.label}</p>
              <p className="mt-1 mb-3 text-[12.5px] text-muted md:hidden">{question.many ? "Select all that apply" : "Choose one"}</p>
              <div role="group" aria-labelledby={`label-${question.id}`}>
                {question.options.map((option) => {
                  const on = chosen.includes(option);
                  return (
                    <button key={option} type="button" aria-pressed={on} onClick={() => choose(question, option)}
                      className={`flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-left text-sm md:min-h-9 md:rounded-[9px] md:text-[13px] ${on ? "bg-green/8 text-green" : "hover:bg-deep/5"}`}>
                      <span className="flex-1">{option}</span>
                      <span aria-hidden="true" className={on ? "" : "invisible"}>✓</span>
                    </button>
                  );
                })}
              </div>
              {question.many && (
                <button type="button" onClick={() => { setOpenList(""); document.getElementById(`pick-${question.id}`)?.focus(); }}
                  className={`${buttonClass("primary")} mt-2 w-full`}>Done</button>
              )}
            </div>
          </>
        )}
      </div>
    );
  };

  return (
    <dialog ref={dialog} tabIndex={-1} aria-labelledby="proposal-title"
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
      // Escape closes an open list first, then the pop-up.
      onKeyDown={(e) => { if (e.key === "Escape" && openList) { e.preventDefault(); setOpenList(""); document.getElementById(`pick-${openList}`)?.focus(); } }}
      onClose={() => { setOpenList(""); setShowBooking(false); }}
      className="m-auto h-[calc(100dvh-40px)] max-h-none w-full max-w-none overflow-hidden rounded-t-[28px] bg-paper p-0 text-ink outline-none backdrop:bg-night/60 max-md:mb-0 md:h-[min(92dvh,720px)] md:w-[min(940px,calc(100%-48px))] md:rounded-[28px]">
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-3.5 pt-4 pr-4 pl-6 md:px-5">
          <div aria-hidden="true" className="hidden w-11 md:block" />
          <ol className="flex flex-1 justify-center gap-2 md:gap-4">
            {steps.map((item, i) => (
              <li key={item.title[1]} className="flex-1 md:max-w-[156px]">
                <button type="button" disabled={i >= step} aria-current={i === step ? "step" : undefined} onClick={() => goTo(i)}
                  aria-label={`Step ${i + 1} of ${steps.length}`} className="block w-full py-3 enabled:cursor-pointer">
                  <span className={`block h-1.5 rounded-full transition-colors ${i <= step ? "bg-green" : "bg-[#d3d9d6]"}`} />
                </button>
              </li>
            ))}
          </ol>
          <button type="button" aria-label="Close" onClick={() => dialog.current!.close()}
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white shadow-[0_8px_20px_-10px_rgba(14,43,37,0.35)]">✕</button>
        </div>

        <form noValidate onSubmit={(e) => { e.preventDefault(); next(); }} className="flex min-h-0 flex-1 flex-col overflow-y-auto max-md:scroll-pb-36">
          <div className="px-6 md:px-[76px]">
            <h2 id="proposal-title" ref={heading} tabIndex={-1} className="mt-2 font-display text-[32px] leading-[1.12] font-light tracking-[-0.03em] outline-none md:text-center md:text-[30px]">
              {current.title[0]} <span className="bg-linear-to-r from-ink to-[#8e9a94] bg-clip-text text-transparent">{current.title[1]}</span>
            </h2>
            <p className="mt-2 text-[13px] text-muted md:text-center">Online sending isn&apos;t ready yet, so this form can&apos;t reach us. To reach us today, email or call us.</p>

            <div className="mt-5 flex flex-col gap-[18px] md:mt-6 md:gap-4">
              {last && (
                <div className="grid gap-[18px] md:grid-cols-2 md:gap-x-6 md:gap-y-4">
                  <Field {...detail("name")} label="Name*" autoComplete="name" placeholder="Enter your full name" />
                  <Field {...detail("company")} label="Company / Business name" autoComplete="organization" placeholder="Enter your company or business name" />
                  <Field {...detail("email")} label="Email address*" type="email" autoComplete="email" placeholder="Enter your email address" />
                  <Field {...detail("phone")} label="Mobile / WhatsApp*" type="tel" autoComplete="tel-national" placeholder="Enter your mobile number" phone />
                </div>
              )}
              {current.questions.map(picker)}
            </div>

            <div role="status" data-notice>{notSent && <div className="mt-4"><NotSent what="request" /></div>}</div>

            <button type="button" aria-expanded={showInfo} onClick={(e) => {
              setShowInfo(!showInfo);
              const panel = e.currentTarget.closest("form")!.querySelector(".dark-panel")!;
              setTimeout(() => panel.scrollIntoView({ block: "nearest" }), 0);
            }} className="mt-3 min-h-11 cursor-pointer text-[13px] font-medium text-green underline underline-offset-4 md:hidden">
              Here&apos;s what we&apos;ll put together
            </button>
          </div>

          {/* The buttons stay at the bottom of the screen on phones. */}
          <div className="mt-auto border-t border-deep/10 bg-paper px-6 pt-3.5 pb-4 max-md:sticky max-md:bottom-0 max-md:order-2 md:mt-6 md:flex md:items-center md:justify-between md:border-0 md:px-[76px] md:pb-6">
            <div className="flex gap-2.5">
              {step > 0 && <button type="button" onClick={() => goTo(step - 1)} className={`${buttonClass("secondary")} max-md:w-28 max-md:px-0`}>Previous</button>}
              <button type="submit" className={`${buttonClass("primary")} max-md:flex-1`}>{last ? "Request my Proposal" : "Continue"}</button>
            </div>
            <div className="text-center text-[12.5px] text-body max-md:mt-2">
              prefer a meeting instead?{" "}
              <button type="button" onClick={() => setShowBooking(true)} className="min-h-10 cursor-pointer underline underline-offset-2 hover:text-green">schedule a meeting</button>
              <span role="status" className="block text-muted">{showBooking && "Online booking is coming soon."}</span>
            </div>
          </div>

          <div className={`dark-panel m-3 shrink-0 scroll-mb-40 max-md:order-1 rounded-[18px] px-6 py-6 text-white md:block md:px-12 ${showInfo ? "" : "hidden"}`}>
            <h3 className="font-display text-xl font-light tracking-[-0.02em] md:text-2xl">Here&apos;s What We&apos;ll Put Together</h3>
            <ul className="mt-5 grid gap-5 md:grid-cols-3">
              {promises.map(([title, text]) => (
                <li key={title} className="border-l-2 border-lime pl-4">
                  <p className="font-display text-[15px]">{title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#a9b2ae]">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </form>
      </div>
    </dialog>
  );
}
