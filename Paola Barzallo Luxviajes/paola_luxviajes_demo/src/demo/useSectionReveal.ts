import { useEffect, useRef, useState } from "react";

export function useSectionReveal<T extends HTMLElement = HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      setRevealed(true);
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;

        setInView(entry.isIntersecting);

        if (entry.intersectionRatio >= 0.12) {
          setRevealed(true);
        }
      },
      { threshold: [0, 0.12], rootMargin: "0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { ref, revealed, inView };
}

