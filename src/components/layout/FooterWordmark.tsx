"use client";

import {
  domAnimation,
  LazyMotion,
  m,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import djangoGirlsGroup from "@/assets/images/footer/django-girls-group.webp";
import djangoGirlsTable from "@/assets/images/footer/django-girls-table.webp";
import workshopClass from "@/assets/images/footer/workshop-class.webp";
import workshopRoom from "@/assets/images/footer/workshop-room.webp";
import workshopTalk from "@/assets/images/footer/workshop-talk.webp";

const WORD = "Community";
const wordClass =
  "font-sans font-black uppercase leading-none whitespace-nowrap text-[16vw] tracking-tight w-full text-center";

const djangoGirls = "Django Girls Koforidua. Photo: KhoPhi";
const workshop = "IT literacy workshop, Koforidua";
const photos = [
  { src: djangoGirlsGroup.src, caption: djangoGirls },
  { src: workshopClass.src, caption: workshop },
  { src: djangoGirlsTable.src, caption: djangoGirls },
  { src: workshopTalk.src, caption: workshop },
  { src: workshopRoom.src, caption: workshop },
];

const EASE = "cubic-bezier(0.3, 0, 0.2, 1)";
/** Shortest time a photo stays, so a fast sweep doesn't turn into flicker. */
const MIN_STAY = 650;
/** With the pointer resting on the word, the next photo comes by itself. */
const AUTO_NEXT = 2600;

/**
 * The big wordmark that opens the footer on every page. Sized in vw so the
 * one word always spans the screen, and hidden from screen readers: it is
 * decoration, the logo below already names us.
 *
 * It rises into place from below the first time it scrolls into view. The
 * wrapper clips it, so the word comes up out of the footer's edge rather
 * than floating over the page above. The wrapper is what is watched: the
 * word itself starts mostly clipped, so it would never count as in view.
 *
 * Hovering opens the letters onto photos of our events. The first spreads
 * from where the pointer comes in, each letter crossed sends out another, and
 * the word closes towards where the pointer leaves. Two layers take turns:
 * the new photo opens on top of the last one. Touch screens have no hover, so
 * there the photos are display: none and never downloaded.
 *
 * LazyMotion with the DOM features keeps this to the small animation
 * bundle, since it ships on every page.
 */
export function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLParagraphElement | null)[]>([]);
  // What the animation is up to. None of it needs a render.
  const show = useRef({
    photo: -1,
    layer: 0,
    letter: -1,
    since: 0,
    x: 0,
    y: 0,
    ready: new Set<number>(),
    timer: undefined as ReturnType<typeof setInterval> | undefined,
  });
  const [caption, setCaption] = useState("");
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const near = useInView(ref, { once: true, margin: "600px 0px" });
  const reduceMotion = useReducedMotion();
  const shown = inView || reduceMotion;

  // Fetch the photos as the footer gets close, so none opens half loaded.
  useEffect(() => {
    if (!near || !window.matchMedia("(hover: hover)").matches) return;
    photos.forEach((photo, index) => {
      const image = new Image();
      image.onload = () => show.current.ready.add(index);
      image.src = photo.src;
    });
  }, [near]);

  useEffect(() => {
    const state = show.current;
    return () => clearInterval(state.timer);
  }, []);

  /** Grows or shrinks an element's round opening, centred on the pointer. */
  function circle(el: HTMLElement, open: boolean, restart: boolean) {
    const { x, y } = show.current;
    const { width, height } = el.getBoundingClientRect();
    // Just far enough to reach the end of the word from here.
    const reach = Math.ceil(Math.max(x, width - x) + height);
    const current = getComputedStyle(el).clipPath;
    const from =
      restart || (open && current.startsWith("circle(0"))
        ? `circle(0px at ${x}px ${y}px)`
        : current;
    const to = `circle(${open ? reach : 0}px at ${x}px ${y}px)`;
    for (const running of el.getAnimations()) running.cancel();
    el.style.clipPath = to;
    if (reduceMotion) return;
    el.animate([{ clipPath: from }, { clipPath: to }], {
      duration: open ? 1100 : 800,
      easing: EASE,
    });
  }

  function nextPhoto(first = false) {
    const state = show.current;
    const choices = [...state.ready].filter((index) => index !== state.photo);
    if (choices.length === 0) return;
    state.photo = choices[Math.floor(Math.random() * choices.length)];
    state.since = performance.now();
    const below = layers.current[state.layer];
    state.layer = 1 - state.layer;
    const above = layers.current[state.layer];
    if (!above || !below) return;
    above.style.backgroundImage = `url(${photos[state.photo].src})`;
    above.style.zIndex = "1";
    below.style.zIndex = "0";
    // The first photo is opened by the window around it.
    if (first) above.style.clipPath = "none";
    else circle(above, true, true);
    setCaption(photos[state.photo].caption);
  }

  /** Remembers where the pointer is, and says which letter it is on. */
  function track(event: PointerEvent) {
    const state = show.current;
    const box = event.currentTarget.getBoundingClientRect();
    state.x = event.clientX - box.left;
    state.y = event.clientY - box.top;
    return Math.floor((state.x / box.width) * WORD.length);
  }

  function enter(event: PointerEvent) {
    if (event.pointerType === "touch" || !windowRef.current) return;
    const state = show.current;
    state.letter = track(event);
    nextPhoto(true);
    circle(windowRef.current, true, false);
    clearInterval(state.timer);
    if (reduceMotion) return;
    state.timer = setInterval(() => {
      if (performance.now() - state.since >= AUTO_NEXT) nextPhoto();
    }, 200);
  }

  function move(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    const state = show.current;
    const letter = track(event);
    if (reduceMotion || letter === state.letter) return;
    if (performance.now() - state.since < MIN_STAY) return;
    state.letter = letter;
    nextPhoto();
  }

  function leave(event: PointerEvent) {
    if (event.pointerType === "touch" || !windowRef.current) return;
    track(event);
    clearInterval(show.current.timer);
    circle(windowRef.current, false, false);
  }

  return (
    <div
      ref={ref}
      aria-hidden
      className="w-full overflow-hidden pt-10 sm:pt-14 select-none"
    >
      <LazyMotion features={domAnimation} strict>
        <m.div
          initial={false}
          animate={shown ? { y: 0, opacity: 1 } : { y: "70%", opacity: 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 1.1, ease: [0.16, 1, 0.3, 1] }
          }
          onPointerEnter={enter}
          onPointerMove={move}
          onPointerLeave={leave}
          className="group relative"
        >
          <p className={`${wordClass} text-zinc-700`}>{WORD}</p>
          <div
            ref={windowRef}
            style={{ clipPath: "circle(0px at 50% 50%)" }}
            className="absolute inset-0 hidden [@media(hover:hover)]:block"
          >
            {[0, 1].map((layer) => (
              <p
                key={layer}
                ref={(el) => {
                  layers.current[layer] = el;
                }}
                className={`${wordClass} absolute inset-0 bg-clip-text bg-cover bg-center text-transparent`}
              >
                {WORD}
              </p>
            ))}
          </div>
          <span className="absolute right-4 bottom-0 hidden font-mono text-[10px] text-zinc-400 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [@media(hover:hover)]:block">
            {caption}
          </span>
        </m.div>
      </LazyMotion>
    </div>
  );
}
