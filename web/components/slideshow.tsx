"use client";

import { useEffect, useState } from "react";
import { Cover, PartyDetails, Premise, Presenting, Signup, TopicIdeas } from "./slides";

const slides = [
  { label: "The invite", component: Cover, steps: 0 },
  { label: "The plan", component: Premise, steps: 4 },
  { label: "Topic ideas", component: TopicIdeas, steps: 4 },
  { label: "Want to present?", component: Presenting, steps: 4 },
  { label: "Party details", component: PartyDetails, steps: 5 },
  { label: "Sign me up", component: Signup, steps: 0 },
] as const;

const button = "inline-flex min-h-11 items-center justify-center border border-[#777] bg-[#eee] px-4 text-base text-black shadow-[inset_1px_1px_0_white] hover:bg-[#ddd] disabled:cursor-not-allowed disabled:bg-[#f5f5f5] disabled:text-[#666]";

type Position = { current: number; revealed: number };

function advance({ current, revealed }: Position): Position {
  if (revealed < slides[current].steps) return { current, revealed: revealed + 1 };
  return { current: (current + 1) % slides.length, revealed: 0 };
}

function goBackPosition({ current, revealed }: Position): Position {
  if (revealed > 0) return { current, revealed: revealed - 1 };
  if (current === 0) {
    const previous = slides.length - 1;
    return { current: previous, revealed: slides[previous].steps };
  }
  const previous = current - 1;
  return { current: previous, revealed: slides[previous].steps };
}

function Icon({ name }: { name: "left" | "right" | "restart" }) {
  const paths = {
    left: "M19 12H5m6-6-6 6 6 6",
    right: "M5 12h14m-6-6 6 6-6 6",
    restart: "M4 11a8 8 0 1 1 2 6m-2-1v-5H2m2 0h5",
  };
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

export default function Slideshow() {
  const [{ current, revealed }, setPosition] = useState<Position>({ current: 0, revealed: 0 });
  const isRestart = current === slides.length - 1 && revealed === slides[current].steps;
  const advancePosition = () => setPosition((value) => {
    const next = advance(value);
    window.history.pushState({ slideshow: next }, "", window.location.href);
    return next;
  });
  const goBack = () => setPosition((value) => {
    const next = goBackPosition(value);
    if (next.current !== value.current || next.revealed !== value.revealed) {
      window.history.pushState({ slideshow: next }, "", window.location.href);
    }
    return next;
  });
  const Slide = slides[current].component;

  useEffect(() => {
    window.history.replaceState({ slideshow: { current: 0, revealed: 0 } }, "", window.location.href);
    function onPopState(event: PopStateEvent) {
      const next = event.state?.slideshow as Position | undefined;
      if (
        next &&
        Number.isInteger(next.current) &&
        next.current >= 0 &&
        next.current < slides.length &&
        Number.isInteger(next.revealed) &&
        next.revealed >= 0 &&
        next.revealed <= slides[next.current].steps
      ) {
        setPosition(next);
      }
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (window.matchMedia("(max-width: 639px) and (orientation: portrait)").matches || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, [contenteditable]"))) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        setPosition((value) => event.key === "ArrowRight"
          ? (() => {
              const next = advance(value);
              window.history.pushState({ slideshow: next }, "", window.location.href);
              return next;
            })()
          : (() => {
              const next = goBackPosition(value);
              if (next.current !== value.current || next.revealed !== value.revealed) {
                window.history.pushState({ slideshow: next }, "", window.location.href);
              }
              return next;
            })());
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main
      className="flex h-dvh items-center justify-center overflow-hidden bg-[#fff8e7] p-[10px]"
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest(".rotate-prompt, a, button, input, select, textarea, [contenteditable]")) return;
        advancePosition();
      }}
    >
      <div className="rotate-prompt" role="status">Please turn your phone sideways to view invite xoxoxo.</div>
      <div className="presentation flex w-full max-w-[min(100%,calc((100dvh-74px)*16/9))] flex-col">
        <section
          key={current}
          id="slide"
          aria-label={`Slide ${current + 1}: ${slides[current].label}`}
          className="slide-enter slide-frame aspect-video w-full shrink-0 cursor-pointer overflow-hidden border-2 border-black bg-white"
        >
          <div className="slide-inner flex h-full items-center">
            <Slide revealed={revealed} />
          </div>
        </section>
        <nav aria-label="Slideshow controls" className="mt-[10px] flex shrink-0 justify-center gap-2">
          <span role="status" className="sr-only">Slide {current + 1} of {slides.length}: {slides[current].label}</span>
          <button aria-label="Previous slide" aria-controls="slide" onClick={goBack} className={button}><Icon name="left" /></button>
          <button aria-label={isRestart ? "Start slideshow over" : revealed < slides[current].steps ? "Reveal next item" : "Next slide"} aria-controls="slide" onClick={advancePosition} className={button}><Icon name={isRestart ? "restart" : "right"} /></button>
        </nav>
      </div>
    </main>
  );
}
