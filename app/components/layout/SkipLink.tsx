import { useContent } from "~/content";

export function SkipLink() {
  const { ui } = useContent();
  return (
    <a
      href="#main"
      className="sr-only bg-abyss px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
    >
      {ui.skipToContent}
    </a>
  );
}
