import { useEffect, type RefObject } from "react";

const REVEAL_SELECTOR = ".pao-reveal, .pao-reveal-group";

export function useEcosystemReveal(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const revealImmediately =
      reducedMotion || typeof IntersectionObserver === "undefined";

    const observer = revealImmediately
      ? null
      : new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add("is-revealed");
              observer?.unobserve(entry.target);
            });
          },
          { threshold: 0.01, rootMargin: "0px 0px -4% 0px" }
        );

    const observed = new WeakSet<Element>();

    const scan = () => {
      root.querySelectorAll(REVEAL_SELECTOR).forEach((element) => {
        if (element.classList.contains("is-revealed")) return;

        if (revealImmediately) {
          element.classList.add("is-revealed");
          return;
        }

        if (!observer || observed.has(element)) return;
        observed.add(element);
        observer.observe(element);
      });
    };

    scan();

    const mutations = new MutationObserver(scan);
    mutations.observe(root, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer?.disconnect();
    };
  }, [rootRef]);
}
