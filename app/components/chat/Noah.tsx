import type { CSSProperties } from "react";
import arm from "~/assets/noah/arm.webp";
import avatar from "~/assets/noah/avatar.webp";
import body from "~/assets/noah/body.webp";
import face from "~/assets/noah/face.webp";
import head from "~/assets/noah/head.webp";
import lids from "~/assets/noah/lids.webp";

/** Everything the mascot needs before he makes his entrance. */
export const noahImages = [body, arm, head, lids, face];

const Layer = ({ src, className }: { src: string; className?: string }) => <img src={src} alt="" width={280} height={350} draggable={false} className={className} />;

/**
 * Noah, the shop's mascot: a small black and white Shih Tzu puppy. Original
 * artwork painted by scripts/noah-art, in transparent layers so he can
 * blink and wave (styles: "Noah" in app.css).
 */
export function Noah({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`noah ${className}`}>
      <Layer src={body} />
      <Layer src={arm} className="noah-arm" />
      <span className="noah-head">
        <Layer src={head} />
        <Layer src={lids} className="noah-lids" />
        <Layer src={face} />
      </span>
    </span>
  );
}

/** His face, for the small pictures beside messages. */
export const NoahAvatar = ({ className }: { className?: string }) => <img src={avatar} alt="" width={96} height={96} className={className} />;

export function Paw({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} fill="currentColor" aria-hidden="true">
      <ellipse cx="5.5" cy="11" rx="2.2" ry="3" />
      <ellipse cx="9.7" cy="6.2" rx="2.2" ry="3.2" />
      <ellipse cx="14.9" cy="6.2" rx="2.2" ry="3.2" />
      <ellipse cx="19" cy="11" rx="2.2" ry="3" />
      <path d="M12.2 11.5c-3.2 0-6 3.6-6 6.2 0 2 1.5 2.8 3 2.8 1.2 0 1.9-.6 3-.6s1.9.6 3 .6c1.5 0 3-.8 3-2.8 0-2.6-2.8-6.2-6-6.2z" />
    </svg>
  );
}
