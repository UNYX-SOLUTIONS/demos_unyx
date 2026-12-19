import { Fragment } from "react";

import { identityWords } from "./demoData";

export function IdentityStrip() {
  return (
    <section
      id="identidad"
      aria-label="Franja de identidad"
      className="w-full overflow-hidden bg-pao-butter py-6 text-pao-wine"
    >
      <div className="pao-no-scrollbar mx-auto flex w-full max-w-7xl items-center justify-start gap-6 overflow-x-auto whitespace-nowrap px-6 md:justify-between">
        {identityWords.map((word, index) => (
          <Fragment key={word}>
            <span className="text-sm font-semibold uppercase tracking-[0.18em]">
              {word}
            </span>
            {index < identityWords.length - 1 && (
              <span aria-hidden="true" className="text-sm">
                ✳
              </span>
            )}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
