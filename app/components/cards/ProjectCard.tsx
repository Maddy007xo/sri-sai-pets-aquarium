import type { Project } from "~/content/types";
import { getMedia } from "~/content/media";
import { useContent } from "~/content";
import { Media } from "~/components/ui/Media";
import { Value } from "~/components/ui/Value";

/**
 * Editorial case-study card: large image with project metadata set like a
 * magazine caption. While the image is temporary stock it is captioned as
 * illustrative, so it is never presented as a real Sri Sai project.
 */
export function ProjectCard({ project, sizes }: { project: Project; sizes: string }) {
  const { ui } = useContent();
  const isStock = getMedia(project.media).status !== "real";
  const meta = [
    { label: "Type", value: project.type },
    { label: "Location", value: project.location },
    { label: "Aquarium", value: project.size },
  ];

  return (
    <article className="group">
      <div className="relative">
        <Media id={project.media} sizes={sizes} aspect="aspect-[16/10]" zoomOnHover />
        {isStock ? (
          <p className="absolute bottom-3 right-3 bg-abyss/75 px-2 py-1 text-[0.6875rem] tracking-[0.04em] text-canvas/85">
            {ui.illustrative}
          </p>
        ) : null}
      </div>
      <div className="mt-6 grid gap-6 2xl:grid-cols-[1fr_auto] 2xl:items-end">
        <div>
          <h3 className="font-display text-h3 text-fg">
            <Value value={project.name} />
          </h3>
          <p className="mt-3 max-w-[44ch] font-display text-xl italic text-fg-muted">“{project.concept}”</p>
        </div>
        <dl className="grid grid-cols-3 gap-4 border-t border-line pt-4 sm:gap-6 2xl:min-w-[26rem]">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="eyebrow text-fg-muted">{m.label}</dt>
              <dd className="mt-2 text-sm text-fg">
                <Value value={m.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
