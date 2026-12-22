"use client";

import {
  useEffect,
  useReducer,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { homeContent } from "@/content/home";
import styles from "./technology-carousel.module.css";

const interval = 2200;
type Content = typeof homeContent.hero.carousel;

export function TechnologyCarousel({ content }: { content: Content }) {
  const { slides } = content;
  const root = useRef<HTMLDivElement>(null);
  const touch = useRef<React.Touch | null>(null);
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);
  const [{ active, previous, direction }, move] = useReducer(
    (
      state: { active: number; previous: number; direction: number },
      step: number
    ) =>
      step === 0
        ? state
        : {
            active: (state.active + step + slides.length) % slides.length,
            previous: state.active,
            direction: Math.sign(step),
          },
    { active: 0, previous: -1, direction: 1 }
  );
  const running = playing && visible;
  const slide = slides[active];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!reduced.matches);
    const respectMotion = () => {
      if (reduced.matches) setPlaying(false);
    };
    // A hidden mobile carousel has no intersection, even after resizing.
    let onScreen = false;
    const syncVisibility = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      syncVisibility();
    });
    observer.observe(root.current!);
    document.addEventListener("visibilitychange", syncVisibility);
    reduced.addEventListener("change", respectMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
      reduced.removeEventListener("change", respectMotion);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => move(1), interval);
    return () => window.clearTimeout(timer);
  }, [active, running]);

  return (
    <div
      ref={root}
      role="group"
      aria-roledescription="carousel"
      aria-label={content.label}
      className={styles.carousel}
      style={
        {
          "--interval": interval + "ms",
          "--shift": direction * 48 + "px",
        } as CSSProperties
      }
      onFocus={(event) => {
        if (
          !event.currentTarget.contains(event.relatedTarget) &&
          event.target.matches(":focus-visible")
        )
          setPlaying(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          setPlaying(false);
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
      onTouchStart={(event) => {
        touch.current = event.touches.length === 1 ? event.touches[0] : null;
      }}
      onTouchCancel={() => {
        touch.current = null;
      }}
      onTouchEnd={(event) => {
        const start = touch.current;
        touch.current = null;
        const end = event.changedTouches[0];
        if (!start || start.identifier !== end.identifier) return;
        const dx = end.clientX - start.clientX;
        const dy = end.clientY - start.clientY;
        if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.35)
          move(-Math.sign(dx));
      }}
    >
      <div className={styles.stage} aria-hidden="true">
        {slides.map(({ name, topics }, i) => (
          <figure
            key={name}
            data-active={i === active}
            className={styles.frame}
            data-motion={
              i === previous
                ? "out"
                : i === active && previous !== -1
                  ? "in"
                  : undefined
            }
          >
            <div className={styles.art} aria-hidden="true" />
            <figcaption>
              <span className={styles.tech}>{name}</span>
              {topics.map((topic) => (
                <span key={topic}>{topic}</span>
              ))}
            </figcaption>
          </figure>
        ))}
      </div>
      <p
        className="sr-only"
        aria-live={running ? "off" : "polite"}
        aria-atomic="true"
      >
        {active + 1} / {slides.length}.{" "}
        {[slide.name, ...slide.topics].join(", ")}
      </p>
      {playing !== null && (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? content.pause : content.play}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d={
                  playing ? "M4 2h2.5v12H4ZM10 2h2.5v12H10Z" : "M4 2 14 8 4 14Z"
                }
              />
            </svg>
          </button>
          <button
            type="button"
            aria-label={content.previous}
            onClick={() => move(-1)}
          >
            <Chevron />
          </button>
          {slides.map(({ name }, i) => (
            <button
              type="button"
              key={name}
              aria-label={name}
              aria-pressed={i === active}
              className={styles.dot}
              onClick={() => move(i - active)}
            >
              <span
                className={
                  i === active && running ? styles.progress : undefined
                }
              />
            </button>
          ))}
          <button
            type="button"
            aria-label={content.next}
            onClick={() => move(1)}
          >
            <Chevron forward />
          </button>
        </div>
      )}
    </div>
  );
}

function Chevron({ forward = false }: { forward?: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      aria-hidden="true"
    >
      <path d={forward ? "M7 3l7 7-7 7" : "M13 3l-7 7 7 7"} />
    </svg>
  );
}
