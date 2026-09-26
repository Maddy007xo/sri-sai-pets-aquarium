import { Camera } from "lucide-react";
import { m } from "motion/react";
import { getMedia, type MediaId } from "~/content/media";
import { useContent } from "~/content";
import { cn } from "~/lib/cn";
import { duration, ease, inView } from "~/motion/tokens";

interface MediaProps {
  id: MediaId;
  /** Responsive `sizes` attribute — describe the rendered width. */
  sizes: string;
  /** Aspect-ratio class for the frame, e.g. "aspect-[4/5]". Omit to fill the parent. */
  aspect?: string;
  /** Above-the-fold image: eager + high fetch priority. */
  priority?: boolean;
  /** Load immediately without raising fetch priority (secondary first-screen images). */
  eager?: boolean;
  /**
   * Show a visible "Illustrative image" label while the photo is temporary
   * stock. Use wherever the image sits next to a claim about Sri Sai (services,
   * sessions, projects) so stock is never read as Sri Sai's own work.
   */
  markStock?: boolean;
  /** Clip-path reveal when scrolled into view. */
  reveal?: boolean;
  /** Zoom slightly when an ancestor with `group` is hovered. */
  zoomOnHover?: boolean;
  className?: string;
  imgClassName?: string;
  /** Override the registry alt text; use "" for purely decorative images. */
  alt?: string;
}

/** Shows "TEMP" badges on stock images when VITE_SHOW_ASSET_FLAGS=true. */
const SHOW_FLAGS = import.meta.env.VITE_SHOW_ASSET_FLAGS === "true";

/**
 * Every photograph on the site goes through this component.
 * – Serves AVIF/WebP/JPEG at the right size with fixed dimensions (no layout shift).
 * – Renders an art-directed "IMAGE REQUIRED" frame when a photo is missing.
 * – Tags temporary stock with data-asset-status for audits.
 */
export function Media({ id, sizes, aspect, priority, eager, markStock, reveal, zoomOnHover, className, imgClassName, alt }: MediaProps) {
  const asset = getMedia(id);
  const { ui } = useContent();
  // Callers may position the frame themselves (e.g. `absolute inset-0` backgrounds).
  const positioned = /(^|\s)(absolute|fixed)(\s|$)/.test(className ?? "");
  const frame = cn(!positioned && "relative", "overflow-hidden", aspect, className);

  if (asset.status === "placeholder" || !asset.picture) {
    // A designed "coming soon" frame at the exact size the real photo will
    // take, so supplying the photo later causes no layout change.
    return (
      <div className={cn(frame, "@container bg-bg-raised")} data-asset-status="placeholder" data-media-id={id} data-required={asset.required}>
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-60 [background-image:repeating-linear-gradient(135deg,var(--color-line)_0_1px,transparent_1px_14px)]"
        />
        {/* Sized to the frame itself (container queries), so it never overflows a small tile. */}
        <div className="absolute inset-2 flex flex-col justify-between overflow-hidden border border-line bg-bg-raised/85 p-3 @[16rem]:inset-3 @[16rem]:p-5 @[28rem]:inset-4 @[28rem]:p-7">
          <span className="eyebrow flex items-center gap-2 text-[0.625rem] text-accent @[16rem]:text-label">
            <Camera aria-hidden="true" strokeWidth={1.5} className="size-3.5 shrink-0 @[16rem]:size-4" />
            {ui.comingSoon}
          </span>
          <span className="max-w-[24ch] font-display text-sm leading-snug text-fg @[16rem]:text-xl @[28rem]:text-2xl">{asset.placeholder ?? asset.required}</span>
        </div>
        <span className="sr-only">{alt ?? asset.alt}</span>
      </div>
    );
  }

  const { sources, img } = asset.picture;
  const image = (
    <picture>
      {sources.avif ? <source type="image/avif" srcSet={sources.avif} sizes={sizes} /> : null}
      {sources.webp ? <source type="image/webp" srcSet={sources.webp} sizes={sizes} /> : null}
      <img
        src={img.src}
        srcSet={sources.jpeg ?? sources.jpg}
        sizes={sizes}
        width={img.w}
        height={img.h}
        alt={alt ?? asset.alt}
        loading={priority || eager ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        style={asset.focus ? { objectPosition: asset.focus } : undefined}
        className={cn(
          "h-full w-full object-cover",
          zoomOnHover &&
            "transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04] group-focus-within:scale-[1.04]",
          imgClassName,
        )}
      />
    </picture>
  );

  const publicMark =
    markStock && asset.status === "stock" ? (
      <span className="pointer-events-none absolute right-2 bottom-2 z-10 bg-abyss/75 px-2 py-1 text-[0.6875rem] tracking-[0.02em] text-canvas/90">
        {ui.illustrative}
      </span>
    ) : null;

  const flag =
    SHOW_FLAGS && asset.status === "stock" ? (
      <span className="pointer-events-none absolute left-2 top-2 z-10 bg-abyss/80 px-2 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-sand">
        {ui.temporaryImage}
      </span>
    ) : null;

  const common = { "data-asset-status": asset.status, "data-media-id": id };

  if (reveal) {
    return (
      <m.div
        className={cn(frame, "bg-ocean")}
        {...common}
        initial={{ clipPath: "inset(8% 8% 8% 8%)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={inView}
        transition={{ duration: duration.reveal * 1.3, ease: ease.out }}
      >
        <m.div
          className="h-full w-full"
          initial={{ scale: 1.12 }}
          whileInView={{ scale: 1 }}
          viewport={inView}
          transition={{ duration: duration.reveal * 1.6, ease: ease.out }}
        >
          {image}
        </m.div>
        {flag}
        {publicMark}
      </m.div>
    );
  }

  return (
    <div className={cn(frame, "bg-ocean")} {...common}>
      {image}
      {flag}
      {publicMark}
    </div>
  );
}
