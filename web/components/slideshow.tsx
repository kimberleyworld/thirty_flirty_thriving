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

function Icon({ name }: { name: "left" | "right" | "restart" | "fullscreen" }) {
  const paths = {
    left: "M19 12H5m6-6-6 6 6 6",
    right: "M5 12h14m-6-6 6 6-6 6",
    restart: "M4 11a8 8 0 1 1 2 6m-2-1v-5H2m2 0h5",
    fullscreen: "M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5",
  };
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

export default function Slideshow() {
  const [{ current, revealed }, setPosition] = useState<Position>({ current: 0, revealed: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const isRestart = current === slides.length - 1 && revealed === slides[current].steps;
  const goBack = () => setPosition((value) => value.current === 0 ? value : { current: value.current - 1, revealed: 0 });
  const Slide = slides[current].component;

  useEffect(() => {
    function onFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Fullscreen is not available in some in-app mobile browsers.
    }
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (window.matchMedia("(max-width: 639px) and (orientation: portrait)").matches || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, [contenteditable]"))) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        setPosition((value) => event.key === "ArrowRight"
          ? advance(value)
          : value.current === 0 ? value : { current: value.current - 1, revealed: 0 });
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
        setPosition(advance);
      }}
    >
      <div className="rotate-prompt" role="status">
        <p>Please turn your phone sideways to view the presentation.</p>
        <button type="button" onClick={toggleFullscreen} className={`${button} fullscreen-prompt-button mt-4`}>
          <Icon name="fullscreen" />
          <span>{isFullscreen ? "Exit fullscreen" : "Go fullscreen"}</span>
        </button>
      </div>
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
          <button aria-label="Previous slide" aria-controls="slide" onClick={goBack} disabled={current === 0} className={button}><Icon name="left" /></button>
          <button aria-label={isFullscreen ? "Exit fullscreen" : "Go fullscreen"} aria-controls="slide" onClick={toggleFullscreen} className={`${button} fullscreen-button`}><Icon name="fullscreen" /></button>
          <button aria-label={isRestart ? "Start slideshow over" : revealed < slides[current].steps ? "Reveal next item" : "Next slide"} aria-controls="slide" onClick={() => setPosition(advance)} className={button}><Icon name={isRestart ? "restart" : "right"} /></button>
        </nav>
      </div>
    </main>
  );
}
