import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

import { journalPosts, paoContact } from "./demoData";
import { PaoImage } from "@/components/PaoImage";

import { useSectionReveal } from "./useSectionReveal";

const AUTOPLAY_DELAY = 6000;
const SCROLL_DURATION = 800;

function getVisibleCount() {
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 768) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

export function JournalSection() {
  const reveal = useSectionReveal();
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const animationFrame = useRef<number | null>(null);
  const animating = useRef(false);
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window === "undefined" ? 4 : getVisibleCount()
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPaused, setAutoPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const maxIndex = Math.max(0, journalPosts.length - visibleCount);
  const progress =
    maxIndex === 0 ? 100 : ((activeIndex + 1) / (maxIndex + 1)) * 100;

  const getStep = () => {
    const scroller = scrollerRef.current;
    const track = scroller?.firstElementChild as HTMLElement | null;
    const item = track?.querySelector<HTMLElement>(".pao-journal-item");
    if (!scroller || !track || !item) return 0;

    const gap = Number.parseFloat(getComputedStyle(track).columnGap || "0");
    return item.getBoundingClientRect().width + gap;
  };

  const cancelScrollAnimation = () => {
    if (animationFrame.current !== null) {
      cancelAnimationFrame(animationFrame.current);
      animationFrame.current = null;
    }
    animating.current = false;
    scrollerRef.current?.classList.remove("pao-no-snap");
  };

  const scrollToIndex = (index: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    cancelScrollAnimation();

    const nextIndex = Math.min(Math.max(index, 0), maxIndex);
    const step = getStep();
    const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    const target = Math.min(nextIndex * step, maxScroll);

    setActiveIndex(nextIndex);

    if (reducedMotion || step === 0) {
      scroller.scrollLeft = target;
      return;
    }

    const start = scroller.scrollLeft;
    const distance = target - start;
    const startTime = performance.now();
    animating.current = true;
    scroller.classList.add("pao-no-snap");

    const tick = (now: number) => {
      const progressValue = Math.min(1, (now - startTime) / SCROLL_DURATION);
      const eased = 1 - Math.pow(1 - progressValue, 3);
      scroller.scrollLeft = start + distance * eased;

      if (progressValue < 1) {
        animationFrame.current = requestAnimationFrame(tick);
      } else {
        animating.current = false;
        animationFrame.current = null;
        scroller.classList.remove("pao-no-snap");
        setActiveIndex(nextIndex);
      }
    };

    animationFrame.current = requestAnimationFrame(tick);
  };

  const goPrevious = () => {
    if (maxIndex <= 0) return;
    scrollToIndex(activeIndex <= 0 ? maxIndex : activeIndex - 1);
  };

  const goNext = () => {
    if (maxIndex <= 0) return;
    scrollToIndex(activeIndex >= maxIndex ? 0 : activeIndex + 1);
  };

  useEffect(() => {
    const updateVisibleCount = () => setVisibleCount(getVisibleCount());
    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
    if (scrollerRef.current) {
      scrollerRef.current.scrollLeft = 0;
    }
  }, [visibleCount]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (
      reducedMotion ||
      !reveal.revealed ||
      !reveal.inView ||
      autoPaused ||
      hovering ||
      focused ||
      maxIndex <= 0
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      scrollToIndex(activeIndex >= maxIndex ? 0 : activeIndex + 1);
    }, AUTOPLAY_DELAY);

    return () => window.clearTimeout(timer);
  }, [
    activeIndex,
    autoPaused,
    focused,
    hovering,
    maxIndex,
    reducedMotion,
    reveal.inView,
    reveal.revealed,
  ]);

  useEffect(() => {
    return () => cancelScrollAnimation();
  }, []);

  const handleScroll = () => {
    if (animating.current) return;

    const scroller = scrollerRef.current;
    const step = getStep();
    if (!scroller || step === 0) return;

    const nextIndex = Math.min(
      maxIndex,
      Math.max(0, Math.round(scroller.scrollLeft / step))
    );
    setActiveIndex(nextIndex);
  };

  return (
    <section
      ref={reveal.ref}
      id="journal"
      className={`pao-journal-section w-full scroll-mt-20 bg-pao-ivory py-16 text-pao-ink sm:py-20 lg:py-24 ${
        reveal.revealed ? "pao-is-revealed" : ""
      } ${reveal.inView ? "pao-in-view" : ""}`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        const nextTarget = event.relatedTarget;
        if (
          !(nextTarget instanceof Node) ||
          !event.currentTarget.contains(nextTarget)
        ) {
          setFocused(false);
        }
      }}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6">
        <div className="pao-journal-header flex flex-col justify-between gap-4 border-b border-pao-wine/15 pb-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-1">
            <span className="pao-journal-eyebrow text-xs font-semibold uppercase tracking-[0.2em] text-pao-wine">
              The Pao Journal · Diario visual
            </span>
            <h2 className="pao-journal-title font-pao-display text-4xl leading-[1.05] text-pao-wine sm:text-5xl lg:text-6xl">
              Postales de mi mundo.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <div className="pao-journal-controls flex items-center gap-2">
              <button
                type="button"
                onClick={goPrevious}
                disabled={maxIndex <= 0}
                aria-label="Fotografía anterior"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-pao-wine/25 text-pao-wine transition-colors hover:bg-pao-butter disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={maxIndex <= 0}
                aria-label="Fotografía siguiente"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-pao-wine/25 text-pao-wine transition-colors hover:bg-pao-butter disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setAutoPaused((value) => !value);
                  setFocused(false);
                }}
                disabled={maxIndex <= 0 || reducedMotion}
                aria-label={
                  autoPaused
                    ? "Reanudar reproducción automática"
                    : "Pausar reproducción automática"
                }
                aria-pressed={autoPaused}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-pao-wine/25 text-pao-wine transition-colors hover:bg-pao-butter disabled:cursor-not-allowed disabled:opacity-40"
              >
                {autoPaused ? (
                  <Play className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <a
              href={paoContact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="pao-journal-instagram inline-flex items-center gap-2 border-b border-pao-wine pb-1 text-sm font-semibold text-pao-wine"
            >
              <span>
                Sígueme en Instagram{" "}
                <span className="pao-journal-instagram-arrow">↗</span>
              </span>
            </a>
          </div>
        </div>

        <div className="pao-journal-gallery relative">
          <div
            ref={scrollerRef}
            className="pao-journal-scroller overflow-x-auto"
            role="region"
            aria-roledescription="carrusel"
            aria-label="Galería de postales de viaje"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                goPrevious();
              } else if (event.key === "ArrowRight") {
                event.preventDefault();
                goNext();
              } else if (event.key === "Home") {
                event.preventDefault();
                scrollToIndex(0);
              } else if (event.key === "End") {
                event.preventDefault();
                scrollToIndex(maxIndex);
              }
            }}
            onScroll={handleScroll}
            onPointerDown={cancelScrollAnimation}
          >
            <div className="pao-journal-track flex items-start gap-8">
              {journalPosts.map((post, index) => (
                <figure
                  key={post.title}
                  className={`pao-journal-item flex flex-col gap-3 ${post.offset}`}
                  aria-roledescription="diapositiva"
                  aria-label={`${index + 1} de ${journalPosts.length}`}
                >
                  <div
                    className={`pao-journal-media ${post.aspect} w-full overflow-hidden rounded-sm bg-pao-surface-low`}
                  >
                    <PaoImage
                      src={post.src}
                      alt={post.alt}
                      className="pao-journal-image h-full w-full object-cover"
                      sizes="(min-width: 1024px) 23vw, (min-width: 768px) 30vw, 82vw"
                      loading={
                        index <= activeIndex + visibleCount ? "eager" : "lazy"
                      }
                    />
                  </div>
                  <figcaption className="pao-journal-caption flex items-center justify-between border-t border-pao-wine/15 pt-2 text-pao-wine">
                    <span className="font-pao-body text-sm">{post.title}</span>
                    <span className="font-pao-body text-xs font-semibold">
                      {post.number}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div
            className="pao-journal-progress absolute -bottom-5 left-0 right-0 h-px overflow-hidden bg-pao-wine/15"
            role="progressbar"
            aria-label="Progreso de la galería"
            aria-valuemin={0}
            aria-valuemax={maxIndex}
            aria-valuenow={activeIndex}
          >
            <span
              className="pao-journal-progress-fill block h-full bg-pao-wine transition-[width] duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

