"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef, useState } from "react";
import { proposalHref } from "@/data/site";
import { BookingButton } from "./BookingButton";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { ServicesMenu } from "./ServicesMenu";
import { Socials } from "./Socials";
import { SolutionsMenu } from "./SolutionsMenu";

const links = [
  { label: "Projects", href: "/projects/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

const dropdowns = ["Services", "Solutions"] as const;
type Dropdown = (typeof dropdowns)[number];

const linkClass = "cursor-pointer border-b pb-1 text-xs tracking-[0.08em] uppercase";

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState<Dropdown | null>(null);
  const bar = useRef<HTMLDivElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);

  // Close the dropdowns and phone menu after moving to another page.
  useEffect(() => {
    setOpen(null);
    drawer.current?.close();
  }, [pathname]);

  // Close a dropdown with Escape or a click elsewhere.
  useEffect(() => {
    const onPress = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    // Close the phone menu if the window grows to computer size.
    const wide = window.matchMedia("(min-width: 64rem)");
    const onWide = () => {
      if (wide.matches) drawer.current?.close();
    };
    document.addEventListener("pointerdown", onPress);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("pointerdown", onPress);
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, []);

  // Links to a section of the current page don't change the path, so close on any link click.
  const closeOnLink = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) {
      setOpen(null);
      drawer.current?.close();
    }
  };

  return (
    <header className="absolute inset-x-0 top-0 z-50 text-deep">
      <nav aria-label="Primary" className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10 xl:px-14">
        <Link href="/" aria-label="Leonexia home" className="justify-self-start"><Logo /></Link>

        <div ref={bar} onClick={closeOnLink} onMouseLeave={() => setOpen(null)} className="relative hidden items-center gap-6 py-3 lg:flex xl:gap-8">
          {/* Each menu sits right after its button, so pressing Tab goes straight into it. */}
          {dropdowns.map((name) => (
            <Fragment key={name}>
              <button type="button" aria-expanded={open === name} onClick={(e) => setOpen(e.detail === 0 && open === name ? null : name)} onMouseEnter={() => setOpen(name)} className={`${linkClass} flex items-center gap-1.5 border-transparent`}>
                {name}
                <Icon path="M6 9l6 6 6-6" className={`size-3 ${open === name ? "rotate-180" : ""}`} />
              </button>
              {open === name && (
                <div className="absolute top-full left-1/2 -translate-x-1/2">
                  <div className={`rounded-3xl border border-white bg-white p-4 shadow-[0_0_0_1px_rgba(14,43,37,0.06),0_24px_60px_-28px_rgba(14,43,37,0.4)] ${name === "Services" ? "w-[400px]" : "w-[520px]"}`}>
                    {name === "Services" ? <ServicesMenu /> : <SolutionsMenu columns="grid-cols-2" />}
                  </div>
                </div>
              )}
            </Fragment>
          ))}
          {links.map((link) => (
            <Link key={link.href} href={link.href} onMouseEnter={() => setOpen(null)} className={`${linkClass} ${pathname.startsWith(link.href) ? "border-lime" : "border-transparent"}`}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden justify-self-end lg:block">
          <BookingButton />
        </div>

        <button type="button" onClick={() => drawer.current?.showModal()} aria-label="Open menu" className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/70 bg-white/60 text-green shadow-md lg:hidden">
          <Icon path="M4 7h16M4 12h16M4 17h16" />
        </button>
      </nav>

      <dialog
        ref={drawer}
        aria-label="Menu"
        onClick={(e) => {
          if (e.target === drawer.current) drawer.current.close();
          else closeOnLink(e);
        }}
        className="m-0 mr-0 ml-auto h-dvh max-h-dvh w-[85%] max-w-[360px] bg-paper p-0 text-deep backdrop:bg-deep/45 lg:hidden"
      >
        <div className="flex min-h-full flex-col px-6 py-6">
          <div className="flex items-center justify-between">
            <span className="font-display text-2xl font-medium">Menu</span>
            <button type="button" onClick={() => drawer.current?.close()} aria-label="Close menu" className="flex size-11 cursor-pointer items-center justify-center">
              <Icon path="M5 5l14 14M19 5L5 19" />
            </button>
          </div>

          <div className="mt-3 flex flex-col text-sm tracking-[0.08em] uppercase">
            {dropdowns.map((name) => (
              <details key={name} name="phone-menu" className="group border-b border-deep/15">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
                  {name}
                  <Icon path="M6 9l6 6 6-6" className="size-4 group-open:rotate-180" />
                </summary>
                <div className="pb-4 tracking-normal normal-case">
                  {name === "Services" ? <ServicesMenu /> : <SolutionsMenu />}
                </div>
              </details>
            ))}
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="flex min-h-14 items-center border-b border-deep/15">{link.label}</Link>
            ))}
          </div>

          <div className="mt-9 flex flex-col gap-3">
            <Button href={proposalHref}>Request a Proposal</Button>
            <BookingButton variant="secondary" />
          </div>

          <div className="mt-9 flex gap-3 text-green">
            <Socials itemClass="border-deep/20" />
          </div>
        </div>
      </dialog>
    </header>
  );
}
