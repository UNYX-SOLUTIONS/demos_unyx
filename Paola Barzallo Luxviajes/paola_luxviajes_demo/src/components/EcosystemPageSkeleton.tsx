export function EcosystemPageSkeleton() {
  return (
    <div className="px-6 py-14 sm:py-20" aria-busy="true" aria-label="Cargando contenido">
      <div className="mx-auto w-full max-w-7xl">
        <div className="pao-skeleton h-3 w-24" />
        <div className="pao-skeleton mt-4 h-12 w-2/3 max-w-2xl sm:h-16" />
        <div className="pao-skeleton mt-4 h-4 w-1/2 max-w-xl" />

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index}>
              <div className="pao-skeleton aspect-[4/3] w-full" />
              <div className="pao-skeleton mt-4 h-3 w-24" />
              <div className="pao-skeleton mt-3 h-6 w-3/4" />
              <div className="pao-skeleton mt-2 h-4 w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
