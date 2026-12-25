declare module "*?responsive" {
  import type { Picture } from "vite-imagetools";
  const picture: Picture;
  export default picture;
}

declare module "*&maxw=361" {
  import type { Picture } from "vite-imagetools";
  const picture: Picture;
  export default picture;
}

declare module "*&maxw=900" {
  import type { Picture } from "vite-imagetools";
  const picture: Picture;
  export default picture;
}
declare module "*&maxw=1280" {
  import type { Picture } from "vite-imagetools";
  const picture: Picture;
  export default picture;
}

/** Non-hero photos capped at 1600px (see app/content/media.ts). */
declare module "*&maxw=1600" {
  import type { Picture } from "vite-imagetools";
  const picture: Picture;
  export default picture;
}
