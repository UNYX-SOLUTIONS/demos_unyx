import { useEffect, useRef, useState } from "react";

const SHOW_DELAY = 180;
const SAFETY_TIMEOUT = 5000;
const FADE_DURATION = 360;

export function BrandLoader() {
  const isLanding = window.location.pathname.replace(/\/+$/, "") === "/demo";
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(false);
  const ready = useRef(false);
  const shown = useRef(false);

  useEffect(() => {
    if (!isLanding) return;

    let fadeTimer = 0;
    let showTimer = 0;
    let safetyTimer = 0;
    let disposed = false;

    const finish = () => {
      if (disposed || ready.current) return;
      ready.current = true;
      window.clearTimeout(showTimer);
      window.clearTimeout(safetyTimer);

      if (shown.current) {
        setLeaving(true);
        fadeTimer = window.setTimeout(() => {
          if (!disposed) setHidden(true);
        }, FADE_DURATION);
      } else {
        setHidden(true);
      }
    };

    const hero = document.querySelector<HTMLImageElement>("img.pao-hero-photo");
    if (hero?.complete && hero.naturalWidth > 0) {
      finish();
    } else {
      showTimer = window.setTimeout(() => {
        if (!disposed && !ready.current) {
          shown.current = true;
          setVisible(true);
        }
      }, SHOW_DELAY);
      hero?.addEventListener("load", finish, { once: true });
      hero?.addEventListener("error", finish, { once: true });
      if (!hero) window.addEventListener("load", finish, { once: true });
      safetyTimer = window.setTimeout(finish, SAFETY_TIMEOUT);
    }

    return () => {
      disposed = true;
      window.clearTimeout(showTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(safetyTimer);
    };
  }, [isLanding]);

  if (!isLanding || hidden) return null;

  return (
    <div
      className={`pao-bootloader ${leaving ? "pao-bootloader--leaving" : ""} ${
        visible ? "" : "invisible"
      }`}
      role="status"
      aria-live="polite"
      aria-label="Cargando Pao Barzallo"
    >
      <span className="pao-bootloader-name">Pao Barzallo.</span>
      <span className="pao-bootloader-star" aria-hidden="true">
        ✦
      </span>
      <span className="pao-bootloader-line" aria-hidden="true" />
      <span className="sr-only">Cargando el contenido principal.</span>
    </div>
  );
}
