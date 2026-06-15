import { useCallback, useEffect, useState } from "react";

export type GalleryItem = {
  img: string;
  title: string;
  category: string;
  meta?: string;
  ratio?: "tall" | "wide" | "square" | "portrait" | "landscape";
};

const ratioClass: Record<NonNullable<GalleryItem["ratio"]>, string> = {
  tall: "aspect-[3/4]",
  wide: "aspect-[4/3]",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  landscape: "aspect-[16/10]",
};

export function MasonryGallery({
  items,
  columns = 3,
}: {
  items: GalleryItem[];
  columns?: 2 | 3;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const go = useCallback(
    (dir: 1 | -1) =>
      setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (open === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, go]);

  // Distribute items across columns in order for a true masonry feel
  const cols: GalleryItem[][] = Array.from({ length: columns }, () => []);
  const colIndex: number[][] = Array.from({ length: columns }, () => []);
  items.forEach((it, i) => {
    const c = i % columns;
    cols[c].push(it);
    colIndex[c].push(i);
  });

  return (
    <>
      <div
        className={`grid gap-6 lg:gap-8 ${
          columns === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {cols.map((col, ci) => (
          <div
            key={ci}
            className={`space-y-6 lg:space-y-8 ${
              ci === 1 ? "lg:pt-16" : ci === 2 ? "lg:pt-0" : ""
            }`}
          >
            {col.map((it, idx) => {
              const globalIndex = colIndex[ci][idx];
              const ratio = ratioClass[it.ratio ?? (idx % 2 === 0 ? "portrait" : "wide")];
              return (
                <button
                  key={globalIndex}
                  type="button"
                  onClick={() => setOpen(globalIndex)}
                  aria-label={`Open ${it.title}`}
                  className={`gallery-luxury group relative w-full ${ratio} bg-brand-black text-left`}
                >
                  <img
                    src={it.img}
                    alt={it.title}
                    loading="lazy"
                    className="gallery-luxury-img absolute inset-0 w-full h-full object-cover"
                  />

                  {/* Shimmer sweep */}
                  <div className="gallery-luxury-shimmer" />

                  {/* Base cinematic overlay */}
                  <div className="gallery-luxury-overlay gallery-luxury-overlay--base" />
                  {/* Hover cinematic overlay */}
                  <div className="gallery-luxury-overlay gallery-luxury-overlay--hover" />

                  {/* Animated corner frame */}
                  <div className="gallery-luxury-frame" />

                  {/* Default caption */}
                  <div className="gallery-luxury-caption gallery-luxury-caption--default absolute bottom-0 left-0 right-0 p-6 text-brand-white z-[4]">
                    <span className="gallery-luxury-category text-brand-orange text-[10px] uppercase tracking-[0.3em] font-medium block">
                      {it.category}
                    </span>
                    <div className="font-serif text-xl mt-1">{it.title}</div>
                  </div>

                  {/* Hover caption */}
                  <div className="gallery-luxury-caption gallery-luxury-caption--hover absolute inset-0 p-8 flex flex-col justify-end text-brand-white z-[4]">
                    <span className="gallery-luxury-category text-brand-orange text-[10px] uppercase tracking-[0.35em] block">
                      {it.category}
                    </span>
                    <div className="font-serif text-2xl md:text-3xl mt-2 leading-tight">
                      {it.title}
                    </div>
                    {it.meta && (
                      <div className="text-xs text-white/60 mt-3 tracking-wider uppercase">
                        {it.meta}
                      </div>
                    )}
                    <div className="mt-5 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-brand-orange">
                      <span className="gallery-luxury-viewline" />
                      <span>View Full</span>
                      <span className="gallery-luxury-ornament" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Lightbox */}
      <div
        className={`fixed inset-0 z-[100] transition-opacity duration-500 ${
          open !== null ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        role="dialog"
        aria-modal="true"
      >
        <div
          className="absolute inset-0 bg-brand-black/95 backdrop-blur-xl"
          onClick={close}
        />
        <button
          type="button"
          onClick={close}
          aria-label="Close gallery"
          className="absolute top-6 right-6 z-10 h-12 w-12 grid place-items-center rounded-full border border-white/20 text-brand-white hover:bg-brand-orange hover:border-brand-orange transition-colors"
        >
          ✕
        </button>
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous image"
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 h-12 w-12 grid place-items-center rounded-full border border-white/20 text-brand-white hover:bg-brand-orange hover:border-brand-orange transition-colors"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next image"
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 h-12 w-12 grid place-items-center rounded-full border border-white/20 text-brand-white hover:bg-brand-orange hover:border-brand-orange transition-colors"
        >
          →
        </button>

        {open !== null && (
          <div className="relative h-full w-full flex flex-col items-center justify-center px-6 py-20">
            <div className="relative max-w-[1400px] w-full max-h-[78vh] flex items-center justify-center">
              <img
                key={open}
                src={items[open].img}
                alt={items[open].title}
                className="max-h-[78vh] w-auto max-w-full object-contain shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)] animate-[fade-in_0.4s_ease-out]"
              />
            </div>
            <div className="mt-8 text-center text-brand-white max-w-[60ch]">
              <span className="text-brand-orange text-[10px] uppercase tracking-[0.4em]">
                {items[open].category}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl mt-3">
                {items[open].title}
              </h3>
              {items[open].meta && (
                <div className="text-xs text-white/50 mt-3 tracking-[0.2em] uppercase">
                  {items[open].meta}
                </div>
              )}
              <div className="mt-6 text-[10px] uppercase tracking-[0.3em] text-white/40 font-mono">
                {String(open + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
