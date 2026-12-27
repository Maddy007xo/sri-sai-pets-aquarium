import { type ComponentType, useCallback, useEffect, useRef, useState } from "react";
import { chat } from "~/content/en/chat";
import type { ChatPanelProps } from "./ChatPanel";
import { Noah, noahImages } from "./Noah";
import { newSession } from "./session";

/** When the speech bubble shows (ms after the page loads), and for how long. */
const BUBBLE_AT = [7_000, 60_000, 180_000];
const BUBBLE_FOR = 7_000;
/** Length of the happy hop (noah-hop in app.css) before the window opens. */
const HOP_MS = 460;

/**
 * Noah peeking in from the right edge. Only the mascot loads with the page; the chat window's
 * code is fetched on the first click. The chat never opens by itself.
 */
export function NoahChat() {
  const [Panel, setPanel] = useState<ComponentType<ChatPanelProps> | null>(null);
  const [open, setOpen] = useState(false);
  const [bubble, setBubble] = useState(false);
  const [met, setMet] = useState(false);
  const [ready, setReady] = useState(false);
  /** He pops in once per page load, not each time the chat closes. */
  const [entered, setEntered] = useState(false);
  const [hop, setHop] = useState(false);
  const [session, setSession] = useState(newSession);
  const button = useRef<HTMLButtonElement>(null);

  // He slides in once all his layers are there, never half drawn.
  useEffect(() => {
    let live = true;
    const load = (src: string) => {
      const img = new Image();
      img.src = src;
      return img.decode().catch(() => undefined);
    };
    void Promise.all(noahImages.map(load)).then(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    if (met) return;
    const timers = BUBBLE_AT.flatMap((at) => [setTimeout(() => setBubble(true), at), setTimeout(() => setBubble(false), at + BUBBLE_FOR)]);
    return () => timers.forEach(clearTimeout);
  }, [met]);

  const openChat = async () => {
    setMet(true);
    setEntered(true);
    setBubble(false);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setHop(true);
    try {
      const [{ ChatPanel }] = await Promise.all([import("./ChatPanel"), new Promise((done) => setTimeout(done, calm ? 0 : HOP_MS))]);
      setPanel(() => ChatPanel);
      setOpen(true);
      setHop(false);
    } catch {
      // The chat's code could not load (e.g. lost connection): the contact page still works.
      window.location.assign("/contact");
    }
  };

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => button.current?.focus());
  }, []);

  return (
    <aside aria-label="Chat with Noah" className="print:hidden">
      {open && Panel ? (
        <Panel session={session} setSession={setSession} onClose={close} />
      ) : (
        <div hidden={!ready} className="noah-dock fixed z-30">
          {bubble && !hop ? (
            <p aria-hidden="true" className="noah-bubble pointer-events-none absolute w-max rounded-2xl rounded-br-sm bg-bubble px-3.5 py-2 text-[0.8125rem] font-semibold text-bubble-fg shadow-[0_12px_28px_-12px_color-mix(in_srgb,var(--color-scrim)_50%,transparent)] lg:text-sm">
              {chat.bubble}
            </p>
          ) : null}
          <button ref={button} type="button" onClick={openChat} disabled={hop} aria-label={chat.open} aria-expanded={false} onAnimationEnd={(e) => e.animationName === "noah-enter" && setEntered(true)} className={`noah-button block w-full cursor-pointer ${entered ? "" : "noah-enter"}`}>
            <span className={hop ? "noah-lean noah-hop" : "noah-lean"}>
              <Noah />
            </span>
          </button>
        </div>
      )}
    </aside>
  );
}
