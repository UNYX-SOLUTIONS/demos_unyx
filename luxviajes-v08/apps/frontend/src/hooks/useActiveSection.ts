import { useEffect, useState } from "react";

export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>();

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const offset = window.scrollY + 130;
      let current: string | undefined;

      ids.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= offset) current = id;
      });

      setActive(current);
    };

    const queue = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);

    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ids]);

  return active;
}
