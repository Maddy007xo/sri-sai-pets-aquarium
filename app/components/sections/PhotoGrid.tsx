import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { getMedia, type MediaId } from "~/content/media";
import { cn } from "~/lib/cn";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { Media } from "~/components/ui/Media";

/** The owner's photos. The upright one sits in the middle column on wide screens. */
const PHOTOS: MediaId[] = ["puppyConure", "greyRabbits", "lovebirdsPerch", "coralTank", "conurePortrait", "whiteRabbits", "pottedPlants", "driftwoodTank", "skullTank"];

const isUpright = (id: MediaId) => {
  const img = getMedia(id).picture?.img;
  return img ? img.h > img.w : false;
};

/**
 * Even 16:9 tiles that show every photo whole: landscape photos fill the tile,
 * upright ones stand centred on a dark ground. A tap opens the larger view.
 */
export function PhotoGrid({ number }: { number: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);

  return (
    <section data-theme="light" aria-labelledby="photos-title" className="py-20 md:py-28">
      <div className="container-site">
        <Eyebrow number={number}>Our photos</Eyebrow>
        <h2 id="photos-title" className="mt-6 font-display text-h2 text-fg">
          Pets and tanks, up close.
        </h2>
        <p className="mt-4 max-w-[52ch] text-fg-muted">Select a photo to see it larger.</p>

        <ul className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:gap-4" aria-label="Our photos">
          {PHOTOS.map((id, i) => (
            <li key={id}>
              <button type="button" onClick={() => setIndex(i)} aria-haspopup="dialog" className="group flex aspect-video w-full cursor-pointer justify-center overflow-hidden bg-abyss">
                <span className="sr-only">View larger: </span>
                <Media id={id} sizes={isUpright(id) ? "(min-width: 1440px) 140px, (min-width: 640px) 11vw, 32vw" : "(min-width: 1440px) 440px, (min-width: 640px) 32vw, 100vw"} className={cn("h-full", isUpright(id) ? "aspect-[9/16]" : "w-full")} zoomOnHover />
              </button>
            </li>
          ))}
        </ul>
      </div>
      {index === null ? null : <Lightbox index={index} onIndex={setIndex} onClose={close} />}
    </section>
  );
}

const control = "grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-canvas/10 text-canvas transition-colors hover:bg-canvas/25 focus-visible:outline-mist";

/** Native modal dialog: keeps focus inside, closes with Esc, returns focus to the photo. */
function Lightbox({ index, onIndex, onClose }: { index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const { picture, alt } = getMedia(PHOTOS[index]);
  const go = (step: number) => onIndex((index + step + PHOTOS.length) % PHOTOS.length);

  useEffect(() => {
    const el = dialog.current!;
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const before = root.style.overflow;
    if (!el.open) el.showModal();
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = before;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  if (!picture) return null;
  return (
    <dialog
      ref={dialog}
      aria-label="Photo viewer"
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null)}
      onTouchEnd={(e) => {
        const moved = touchX.current === null ? 0 : e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(moved) > 50) go(moved < 0 ? 1 : -1);
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-abyss text-canvas"
    >
      <div className="flex h-full flex-col gap-3 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:p-6">
        <div className="flex items-center justify-between">
          <p className="tabular text-sm text-canvas/80">
            {index + 1} / {PHOTOS.length}
          </p>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className={control}>
            <X aria-hidden="true" strokeWidth={1.5} className="size-6" />
          </button>
        </div>
        <picture key={index} className="flex min-h-0 flex-1 items-center justify-center">
          {picture.sources.avif ? <source type="image/avif" srcSet={picture.sources.avif} sizes="100vw" /> : null}
          {picture.sources.webp ? <source type="image/webp" srcSet={picture.sources.webp} sizes="100vw" /> : null}
          <img src={picture.img.src} width={picture.img.w} height={picture.img.h} alt={alt} className="h-full w-full object-contain" />
        </picture>
        <div className="flex items-center justify-between gap-4">
          <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={control}>
            <ChevronLeft aria-hidden="true" strokeWidth={1.5} className="size-6" />
          </button>
          <p aria-live="polite" className="text-center text-sm text-canvas/85">
            {alt}
          </p>
          <button type="button" onClick={() => go(1)} aria-label="Next photo" className={control}>
            <ChevronRight aria-hidden="true" strokeWidth={1.5} className="size-6" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
