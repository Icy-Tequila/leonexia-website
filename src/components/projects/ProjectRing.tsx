"use client";

import { useEffect, useRef } from "react";
import { projects } from "@/data/projects";

// The curved strip of pictures. It turns slowly by itself and can be dragged or swiped.
// It holds still while the pointer is over it, and never turns for people who ask for less motion.
export function ProjectRing() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ring.current!;
    const stage = element.parentElement!.parentElement!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let angle = 0, speed = 0, lastX = 0, dragging = false, hovering = false, frame = 0;

    const down = (e: PointerEvent) => { dragging = true; lastX = e.clientX; speed = 0; stage.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      speed = (e.clientX - lastX) * 0.1;
      lastX = e.clientX;
      angle += speed;
    };
    const up = () => { dragging = false; };
    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") hovering = true; };
    const leave = () => { hovering = false; };

    const tick = () => {
      if (!dragging) {
        if (Math.abs(speed) > 0.01) { angle += speed; speed *= 0.95; }
        else if (!hovering && !calm.matches) angle -= 0.05;
      }
      element.style.transform = `translateZ(560px) rotateY(${angle}deg)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const events = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, pointerenter: enter, pointerleave: leave };
    Object.entries(events).forEach(([name, handler]) => stage.addEventListener(name, handler as EventListener));
    return () => {
      cancelAnimationFrame(frame);
      Object.entries(events).forEach(([name, handler]) => stage.removeEventListener(name, handler as EventListener));
    };
  }, []);

  return (
    <div aria-hidden="true" className="mt-8 h-[270px] cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing sm:h-[460px] lg:mt-16 lg:h-[640px]">
      <div className="relative left-1/2 h-[640px] w-[1440px] origin-top -translate-x-1/2 scale-[0.4] [perspective-origin:50%_45%] [perspective:1300px] sm:scale-[0.72] lg:scale-100">
        <div ref={ring} className="absolute top-20 left-1/2 [transform-style:preserve-3d] [transform:translateZ(560px)]">
          {[...projects, ...projects].map((project, i) => (
            <img key={i} src={project.image} alt="" draggable={false} style={{ transform: `rotateY(${i * 30}deg) translateZ(-600px)` }}
              className="absolute -left-[150px] h-[420px] w-[300px] max-w-none rounded-3xl object-cover [backface-visibility:hidden]" />
          ))}
        </div>
      </div>
    </div>
  );
}
