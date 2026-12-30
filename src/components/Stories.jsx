import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Pause,
  Play,
} from "lucide-react";
import { stories } from "../stories";

const total = stories.length;
const control =
  "inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-action hover:text-action";

function Story({ story }) {
  const { name, admission, intro, experience, fictional } = story;
  const Icon = fictional ? BookOpen : GraduationCap;
  const Text = fictional ? "div" : "blockquote";

  return (
    <article className="grid h-full overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-[.85fr_1.65fr]">
      <div className="flex flex-col justify-center bg-consultation px-6 py-7 text-white sm:p-10 lg:p-12">
        <div className="flex items-center gap-3 text-gold-400 md:flex-col md:items-start md:gap-8">
          <Icon
            aria-hidden="true"
            className="size-6 md:size-11"
            strokeWidth={1.6}
          />
          <span className="text-xs font-bold uppercase tracking-[.15em]">
            {fictional ? "Fictional example" : "Student testimonial"}
          </span>
        </div>
        <h2 className="mt-4 font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
          {name}
        </h2>
        <p className="mt-2 text-sm leading-6 text-blue-100 sm:text-base">
          {admission}
        </p>
      </div>
      <Text className="flex flex-col justify-center gap-5 p-6 sm:p-10 lg:p-14">
        <p className="font-display text-[23px] font-medium leading-snug tracking-tight text-ink sm:text-[26px] lg:text-[29px]">
          {intro}
        </p>
        <p className="text-[15px] leading-7 text-body sm:text-base sm:leading-8">
          {experience}
        </p>
      </Text>
    </article>
  );
}

export default function Stories() {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [hidden, setHidden] = useState(false);
  const touchStart = useRef(null);
  const playing = !paused && !hovered && !focused && !touching && !hidden;
  const move = (step) => setActive((index) => (index + step + total) % total);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motion = () => setReduced(media.matches);
    const visibility = () => setHidden(document.hidden);
    motion();
    visibility();
    setReady(true);
    media.addEventListener("change", motion);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      media.removeEventListener("change", motion);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  function endTouch(event) {
    const start = touchStart.current;
    touchStart.current = null;
    setTouching(false);
    if (!start || event.type === "touchcancel") return;
    const { clientX, clientY } = event.changedTouches[0];
    const dx = clientX - start.clientX;
    if (Math.abs(dx) > Math.max(48, Math.abs(clientY - start.clientY)))
      move(dx < 0 ? 1 : -1);
  }

  return (
    <section
      id="stories"
      className="bg-gradient-to-b from-soft to-canvas py-10 sm:py-14 lg:py-20"
      aria-labelledby="stories-title"
    >
      <div className="wrap">
        <div data-intro className="text-center">
          <p className="section-label justify-center">
            Student experiences &amp; examples
          </p>
          <h1 id="stories-title" className="section-title text-balance">
            Student success stories
          </h1>
        </div>

        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="Success stories"
          className="mx-auto mt-5 grid max-w-[1100px] gap-4 md:mt-8 md:gap-6 lg:mt-12"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setHovered(true);
          }}
          onPointerLeave={() => setHovered(false)}
          onFocusCapture={(event) =>
            setFocused(event.target.matches(":focus-visible"))
          }
          onBlurCapture={() => setFocused(false)}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") move(-1);
            if (event.key === "ArrowRight") move(1);
          }}
        >
          <div
            className="relative overflow-hidden rounded-3xl shadow-card"
            onTouchStart={(event) => {
              touchStart.current =
                event.touches.length === 1 ? event.touches[0] : null;
              setTouching(true);
            }}
            onTouchEnd={endTouch}
            onTouchCancel={endTouch}
          >
            <div
              className={
                ready
                  ? "grid touch-pan-y touch-pinch-zoom"
                  : "flex snap-x snap-mandatory overflow-x-auto"
              }
            >
              {stories.map((story, index) => {
                // Wrap the neighbours so the last story slides straight into the first.
                const half = Math.floor(total / 2);
                const offset = ((index - active + total + half) % total) - half;
                return (
                  <div
                    key={story.name}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={index + 1 + " of " + total}
                    aria-hidden={ready && offset !== 0}
                    className={
                      ready
                        ? "col-start-1 row-start-1 min-w-0 " +
                          (Math.abs(offset) <= 1
                            ? "motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out"
                            : "")
                        : "w-full shrink-0 snap-start"
                    }
                    style={
                      ready
                        ? { transform: "translateX(" + offset * 100 + "%)" }
                        : undefined
                    }
                  >
                    <Story story={story} />
                  </div>
                );
              })}
            </div>
            {ready && !reduced && (
              <div
                className="absolute inset-x-0 bottom-0 h-1 bg-line"
                aria-hidden="true"
              >
                <div
                  key={active}
                  className="h-full origin-left animate-[progress_12s_linear_both] bg-gold-400"
                  style={{ animationPlayState: playing ? "running" : "paused" }}
                  onAnimationEnd={() => move(1)}
                />
              </div>
            )}
          </div>

          {ready && (
            <div className="flex items-center justify-between gap-2 max-md:row-start-1">
              <div className="flex items-center gap-3">
                {!reduced && (
                  <button
                    type="button"
                    className={control}
                    aria-label={paused ? "Play stories" : "Pause stories"}
                    onClick={() => {
                      if (paused) setFocused(false);
                      setPaused(!paused);
                    }}
                  >
                    {paused ? (
                      <Play className="size-4" />
                    ) : (
                      <Pause className="size-4" />
                    )}
                  </button>
                )}
                <span className="text-sm font-bold tabular-nums text-muted">
                  <span className="text-ink">{active + 1}</span> / {total}
                </span>
              </div>
              <div className="hidden items-center sm:flex">
                {stories.map((story, i) => (
                  <button
                    type="button"
                    key={story.name}
                    aria-label={"Show story " + (i + 1) + ", " + story.name}
                    aria-current={i === active ? "true" : undefined}
                    onClick={() => setActive(i)}
                    className="group grid h-11 w-9 place-items-center rounded-full"
                  >
                    <span className="h-2 w-2 rounded-full bg-muted/40 transition-all group-hover:bg-action group-aria-[current]:w-7 group-aria-[current]:bg-action" />
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  className={control}
                  aria-label="Previous story"
                  onClick={() => move(-1)}
                >
                  <ArrowLeft className="size-5" />
                </button>
                <button
                  type="button"
                  className={control}
                  aria-label="Next story"
                  onClick={() => move(1)}
                >
                  <ArrowRight className="size-5" />
                </button>
              </div>
              <span
                className="sr-only"
                aria-live={playing && !reduced ? "off" : "polite"}
                aria-atomic="true"
              >
                {active + 1} of {total}. {stories[active].name}.{" "}
                {stories[active].fictional
                  ? "Fictional example"
                  : "Student testimonial"}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
