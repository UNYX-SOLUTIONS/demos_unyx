import { PaoImage } from "@/components/PaoImage";

import { visaAdvisories, type Advisory } from "./data";
import { ArrowLink, SectionLabel } from "./ui";

const guideRecommendations: Record<string, string[]> = {
  "new-york-travel-guide": ["visa-estados-unidos"],
  "eurotrip-travel-guide": ["visa-schengen"],
  "panama-travel-guide": ["visa-estados-unidos", "visa-schengen"],
};

const imagePositions: Record<string, string> = {
  "visa-estados-unidos": "50% 55%",
  "visa-schengen": "50% 42%",
};

export function VisaRecommendations({ guideSlug }: { guideSlug: string }) {
  const recommendedSlugs = guideRecommendations[guideSlug] ?? [];
  const recommendations = recommendedSlugs
    .map((slug) => visaAdvisories.find((advisory) => advisory.slug === slug))
    .filter(
      (advisory): advisory is Advisory =>
        Boolean(
          advisory &&
            advisory.active &&
            advisory.availability === "available"
        )
    );

  if (recommendations.length === 0) return null;

  return (
    <div>
      <SectionLabel>También te puede interesar</SectionLabel>
      <div
        className={`pao-reveal-group mt-6 grid grid-cols-1 gap-6 ${
          recommendations.length > 1 ? "sm:grid-cols-2" : ""
        }`}
      >
        {recommendations.map((advisory) => (
          <article
            key={advisory.id}
            className="pao-eco-product-card flex h-full flex-col"
          >
            <div className="overflow-hidden rounded-sm bg-pao-surface-low">
              <PaoImage
                src={advisory.image}
                alt={advisory.name}
                className="pao-eco-card-image aspect-[16/10] w-full object-cover"
                style={{
                  objectPosition: imagePositions[advisory.slug] ?? "50% 50%",
                }}
                sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 100vw"
                loading="lazy"
              />
            </div>
            <div className="flex flex-1 flex-col pt-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-pao-muted">
                Asesoría de visas
              </span>
              <h3 className="mt-1 font-pao-display text-2xl leading-tight text-pao-wine sm:text-3xl">
                {advisory.name}
              </h3>
              <p className="mt-2 font-pao-body text-sm leading-6 text-pao-muted">
                {advisory.cardDescription}
              </p>
              <div className="mt-auto pt-4">
                <ArrowLink href={`/shop?categoria=visas#${advisory.slug}`}>
                  Conoce más
                </ArrowLink>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
