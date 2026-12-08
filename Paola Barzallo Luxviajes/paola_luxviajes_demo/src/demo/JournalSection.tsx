import { journalPosts } from "./demoData";

export function JournalSection() {
  return (
    <section
      id="journal"
      className="w-full scroll-mt-20 bg-pao-ivory py-16 text-pao-ink sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6">
        <div className="flex flex-col justify-between gap-4 border-b border-pao-wine/15 pb-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-pao-wine">
              04 / The Pao Journal · Diario visual
            </span>
            <h2 className="font-pao-display text-4xl leading-[1.05] text-pao-wine sm:text-5xl lg:text-6xl">
              Postales de mi mundo.
            </h2>
          </div>

          <a
            href="#instagram"
            className="inline-flex items-center gap-2 self-start border-b border-pao-wine pb-1 text-sm font-semibold text-pao-wine transition-opacity hover:opacity-75 md:self-auto"
          >
            Sígueme en Instagram ↗
          </a>
        </div>

        <div className="grid grid-cols-12 items-start gap-8">
          {journalPosts.map((post) => (
            <figure
              key={post.title}
              className={`col-span-6 flex flex-col gap-3 md:col-span-3 ${post.offset}`}
            >
              <div
                className={`${post.aspect} w-full overflow-hidden rounded-sm bg-pao-surface-low`}
              >
                <img
                  src={post.src}
                  alt={post.alt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-pao-wine/15 pt-2 text-pao-wine">
                <span className="font-pao-body text-sm">{post.title}</span>
                <span className="font-pao-body text-xs font-semibold">
                  {post.number}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
