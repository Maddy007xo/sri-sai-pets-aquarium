import { Phone, RotateCcw, SendHorizontal, X } from "lucide-react";
import { type Dispatch, type KeyboardEvent, type SetStateAction, useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "~/components/ui/WhatsAppIcon";
import { site } from "~/config/site";
import { useContent } from "~/content";
import { chat } from "~/content/en/chat";
import { telUrl, whatsappUrl } from "~/lib/whatsapp";
import { CallbackForm } from "./CallbackForm";
import { Noah, NoahAvatar, Paw } from "./Noah";
import { askNoah, type Item, MAX_MESSAGE, MAX_USER_TURNS, newDraft, newId, newSession, type Session, summarise } from "./session";

export interface ChatPanelProps {
  session: Session;
  setSession: Dispatch<SetStateAction<Session>>;
  onClose: () => void;
}

type Quick = keyof typeof chat.quick;

const chip =
  "min-h-11 cursor-pointer rounded-full border border-line-strong bg-white px-4 text-sm font-semibold text-fg transition-colors duration-[var(--duration-micro)] hover:border-fg hover:bg-mist";

export function ChatPanel({ session, setSession, onClose }: ChatPanelProps) {
  const { categories } = useContent();
  const [text, setText] = useState("");
  const [burst, setBurst] = useState(0);
  // On phones the window covers the page, so it behaves as a modal there.
  const [modal] = useState(() => window.matchMedia("(max-width: 639px)").matches);
  const panel = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    // Focusing the text box on a phone would throw the keyboard over the greeting.
    if (window.matchMedia("(pointer: coarse)").matches) panel.current?.focus();
    else input.current?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const { items, busy, form, ended } = session;
  const formOpen = form !== null;
  useEffect(() => {
    const el = log.current;
    if (!el) return;
    const last = el.querySelector<HTMLElement>("[data-latest]");
    // Bring the start of the newest message into view, with the form below it.
    el.scrollTop = formOpen && last ? last.offsetTop - 12 : el.scrollHeight;
  }, [items.length, busy, formOpen]);

  /** Updates this chat only, so a late answer never lands in a restarted one. */
  const update = (change: (s: Session) => Partial<Session>) => setSession((s) => (s.id === session.id ? { ...s, ...change(s) } : s));
  const say = (t: string, extra: Partial<Item> = {}): Item => ({ id: newId(), from: "noah", text: t, ...extra });

  const ask = async (question: string) => {
    const mine: Item = { id: newId(), from: "user", text: question };
    const history = [...items, mine];
    setBurst((b) => b + 1);
    update(() => ({ items: history, busy: true, form: null }));
    const out = await askNoah(history);
    update((s) => {
      if ("error" in out) {
        const over = out.error === "conversation_limit";
        const help = over || out.error === "unavailable";
        return { busy: false, ended: over, about: question, items: [...s.items, say(chat.errors[out.error], { local: true, contact: help })] };
      }
      const enquiry = out.action === "enquiry";
      const full = history.filter((i) => i.from === "user" && !i.local).length >= MAX_USER_TURNS;
      // Someone insisting ("just roughly?") is still asking about the first thing.
      const about = enquiry && s.about && question.length < 40 ? s.about : question;
      const next = [...s.items, say(out.reply, { contact: Boolean(out.action) })];
      if (full) next.push(say(chat.errors.conversation_limit, { local: true, contact: !out.action }));
      return {
        busy: false,
        ended: full,
        items: next,
        about: out.action ? about : s.about,
        form: enquiry && !s.formOffered ? newDraft(about) : null,
        formOffered: s.formOffered || enquiry,
      };
    });
  };

  const openForm = () =>
    update((s) => ({ form: newDraft(s.about), formOffered: true, items: [...s.items, say(chat.callbackIntro, { local: true })] }));

  const pick = (q: Quick) => {
    if (q !== "callback") update((s) => ({ usedQuick: [...s.usedQuick, q] }));
    if (q === "callback") openForm();
    else if (q === "products") {
      const list = categories.map((c) => `• ${c.title}`).join("\n");
      update((s) => ({
        items: [
          ...s.items,
          { id: newId(), from: "user", text: chat.quick.products },
          say(`${chat.productsIntro}\n${list}\n${chat.productsOutro}`),
        ],
      }));
    } else void ask(chat.quick[q]);
    if (!window.matchMedia("(pointer: coarse)").matches) input.current?.focus();
  };

  const submit = () => {
    const question = text.trim();
    if (!question || busy || ended) return;
    setText("");
    void ask(question);
  };

  const onPanelKey = (e: KeyboardEvent) => {
    if (!modal || e.key !== "Tab") return;
    const all = [...panel.current!.querySelectorAll<HTMLElement>("a[href], button:not(:disabled), input, select, textarea:not(:disabled), [tabindex='0']")];
    const edge = e.shiftKey ? all[0] : all.at(-1);
    if (document.activeElement === edge || (e.shiftKey && document.activeElement === panel.current)) {
      e.preventDefault();
      (e.shiftKey ? all.at(-1) : all[0])?.focus();
    }
  };

  const quick = (Object.keys(chat.quick) as Quick[]).filter((q) => !session.usedQuick.includes(q));
  const showQuick = !busy && !formOpen && !ended && !items.at(-1)?.contact;
  const lastId = items.at(-1)?.id;

  return (
    <div
      ref={panel}
      role="dialog"
      aria-modal={modal || undefined}
      aria-label={chat.open}
      tabIndex={-1}
      data-theme="warm"
      onKeyDown={onPanelKey}
      className="noah-panel fixed z-50 flex flex-col overflow-hidden rounded-[1.75rem] text-fg shadow-[0_32px_80px_-24px_color-mix(in_srgb,var(--color-scrim)_60%,transparent)] outline-none ring-1 ring-ink/10"
    >
      <header className="relative flex shrink-0 items-center gap-3 overflow-hidden bg-abyss h-[4.75rem] px-4 py-3 text-canvas">
        <Paw className="absolute -bottom-3 right-28 size-14 rotate-12 text-white/[0.07]" />
        <Paw className="absolute -top-3 right-44 size-10 -rotate-12 text-white/[0.07]" />
        <Noah className="-mb-14 -ml-1 -mt-1 w-[5.25rem] shrink-0 self-start" />
        <span className="min-w-0 flex-1">
          <span className="block font-display text-2xl leading-none">{chat.name}</span>
          <span className="mt-1 block truncate text-xs text-haze">{chat.role}</span>
        </span>
        <button type="button" onClick={onClose} aria-label={chat.close} className="noah-close relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
          <X aria-hidden="true" className="size-5" />
        </button>
      </header>

      <div ref={log} tabIndex={0} role="log" aria-label="Chat messages" aria-live="polite" className="noah-log relative flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4">
        <Message item={{ id: 0, from: "noah", text: chat.greeting }} />
        {items.map((i) => (
          <div key={i.id} data-latest={i.id === lastId ? "" : undefined} className="space-y-2.5">
            <Message item={i} />
            {i.contact ? <ContactRow about={session.about} onCallback={i.id === lastId && !formOpen ? openForm : undefined} /> : null}
          </div>
        ))}
        {busy ? (
          <div className="flex items-end gap-2">
            <Avatar />
            <span className="flex gap-1.5 rounded-2xl rounded-bl-sm bg-white px-4 py-3.5 text-accent" role="img" aria-label={chat.typing}>
              {[0, 1, 2].map((n) => (
                <Paw key={n} className="noah-dot size-3.5" style={{ animationDelay: `${n * 160}ms` }} />
              ))}
            </span>
          </div>
        ) : null}
        {form ? (
          <CallbackForm
            draft={form}
            onDraft={(d) => update(() => ({ form: d }))}
            summary={summarise(items)}
            onSent={(name) => {
              setBurst((b) => b + 1);
              update((s) => ({ form: null, items: [...s.items, say(chat.sent(name), { local: true })] }));
            }}
            onSkip={() => update((s) => ({ form: null, items: [...s.items, say(chat.skipped, { local: true })] }))}
          />
        ) : null}
        {showQuick ? (
          <div className="flex flex-wrap gap-2 pt-1" role="group" aria-label="Quick replies">
            {quick.map((q) => (
              <button key={q} type="button" onClick={() => pick(q)} className={chip}>
                {chat.quick[q]}
              </button>
            ))}
          </div>
        ) : null}
        {ended ? (
          <button type="button" onClick={() => setSession(newSession())} className={`${chip} inline-flex items-center gap-2`}>
            <RotateCcw aria-hidden="true" className="size-4" /> {chat.restart}
          </button>
        ) : null}
      </div>

      {burst ? (
        <div key={burst} aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-16 h-0">
          {[12, 30, 52, 70, 86].map((left, n) => (
            <Paw key={left} className="noah-paw absolute size-6 text-clay/50" style={{ left: `${left}%`, animationDelay: `${n * 70}ms` }} />
          ))}
        </div>
      ) : null}

      <form
        className="shrink-0 border-t border-line bg-white px-3 pb-2 pt-3"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <div className="flex items-end gap-2">
          <textarea
            ref={input}
            rows={1}
            value={text}
            maxLength={MAX_MESSAGE}
            disabled={ended}
            aria-label={chat.inputLabel}
            placeholder={chat.placeholder}
            enterKeyHint="send"
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                submit();
              }
            }}
            className="noah-input max-h-28 min-h-12 flex-1 resize-none rounded-3xl border border-line-strong bg-canvas px-4 py-3 text-base leading-6 text-ink placeholder:text-stone"
          />
          <button type="submit" disabled={busy || ended || !text.trim()} aria-label={chat.send} className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-btn text-btn-fg transition-colors hover:bg-btn-hover disabled:cursor-default disabled:opacity-45">
            <SendHorizontal aria-hidden="true" className="size-5" />
          </button>
        </div>
        <p className="px-2 pt-2 text-center text-[0.6875rem] leading-snug text-fg-muted">{chat.privacy}</p>
      </form>
    </div>
  );
}

function Avatar() {
  return (
    <NoahAvatar className="size-9 shrink-0" />
  );
}

function Message({ item }: { item: Item }) {
  if (item.from === "user")
    return (
      <p className="noah-pop ml-auto w-fit max-w-[82%] whitespace-pre-line break-words rounded-2xl rounded-br-sm bg-[var(--color-current)] px-4 py-2.5 text-[0.9375rem] leading-normal text-white">
        <span className="sr-only">{chat.you}: </span>
        {item.text}
      </p>
    );
  return (
    <div className="noah-pop flex items-end gap-2">
      <Avatar />
      <p className="min-w-0 max-w-[82%] whitespace-pre-line break-words rounded-2xl rounded-bl-sm bg-white px-4 py-2.5 text-[0.9375rem] leading-normal text-ink">
        <span className="sr-only">{chat.name}: </span>
        {item.text}
      </p>
    </div>
  );
}

function ContactRow({ about, onCallback }: { about: string; onCallback?: () => void }) {
  const tel = telUrl();
  const link = "inline-flex min-h-11 items-center gap-2 rounded-full px-3.5 text-sm font-semibold transition-colors";
  return (
    <div className="flex flex-wrap gap-2">
      {tel ? (
        <a href={tel} className={`${link} bg-abyss text-white hover:bg-[var(--color-current)]`}>
          <Phone aria-hidden="true" className="size-4" /> {chat.call} {site.contact.phoneDisplay}
        </a>
      ) : null}
      <a href={whatsappUrl(chat.whatsappMessage(about))} target="_blank" rel="noopener noreferrer" className={`${link} border border-line-strong bg-white text-ink hover:bg-mist`}>
        <WhatsAppIcon className="size-4" /> {chat.whatsapp}
      </a>
      {onCallback ? (
        <button type="button" onClick={onCallback} className={`${link} cursor-pointer border border-line-strong bg-white text-ink hover:bg-mist`}>
          {chat.quick.callback}
        </button>
      ) : null}
    </div>
  );
}
