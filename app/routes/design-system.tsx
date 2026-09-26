import { ArrowUpRight, Bath, Bird, Cat, Dog, Fish, PawPrint, Rabbit, Scissors, Truck, Wrench } from "lucide-react";
import type { ReactNode } from "react";
import type { Route } from "./+types/design-system";
import { primaryNav, primaryCta } from "~/config/navigation";
import { useContent } from "~/content";
import { whatsappUrlFor } from "~/lib/whatsapp";
import { seo } from "~/lib/seo";
import { cn } from "~/lib/cn";
import { CategoryCard } from "~/components/cards/CategoryCard";
import { ItemCard } from "~/components/cards/ItemCard";
import { ReviewCard } from "~/components/cards/ReviewCard";
import { ProjectCard } from "~/components/cards/ProjectCard";
import { EnquiryForm } from "~/components/feature/EnquiryForm";
import { Logo } from "~/components/layout/Logo";
import type { RouteHandle } from "~/components/layout/SiteShell";
import { Button } from "~/components/ui/Button";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { SelectField, TextField } from "~/components/ui/Field";
import { Hairline } from "~/components/ui/Hairline";
import { Media } from "~/components/ui/Media";
import { Value } from "~/components/ui/Value";
import { WhatsAppIcon } from "~/components/ui/WhatsAppIcon";
import { TextReveal } from "~/motion/TextReveal";

export const handle: RouteHandle = { navTone: "overlay" };

export const meta: Route.MetaFunction = () =>
  seo({ title: "Design Foundation", path: "/design-system", noindex: true, description: "Internal style tile and component reference." });

/* ── Data for the tile ─────────────────────────────────────────────────── */

const PALETTE = [
  { name: "Deep Navy", token: "abyss", hex: "#071421", role: "Dark sections, footer, primary button", dark: true },
  { name: "Dark Ocean", token: "ocean", hex: "#0B2433", role: "Raised surfaces on dark", dark: true },
  { name: "Premium Blue", token: "current", hex: "#0B5C78", role: "Links, focus, button hover (light)", dark: true },
  { name: "Aquatic Teal", token: "lumen", hex: "#00AFC1", role: "Accent on dark only — never text on light", dark: false },
  { name: "Soft Aqua", token: "mist", hex: "#DDF7F7", role: "Rare tints, selection, hover on dark", dark: false },
  { name: "White", token: "white", hex: "#FFFFFF", role: "Cards, form surfaces", dark: false },
  { name: "Warm Off-White", token: "canvas", hex: "#F6F7F5", role: "Primary light background", dark: false },
  { name: "Charcoal", token: "ink", hex: "#182127", role: "Body text on light", dark: true },
  { name: "Champagne Sand", token: "sand", hex: "#C9B99A", role: "Labels & hairlines on dark only", dark: false },
  { name: "Linen", token: "linen", hex: "#F3EEE6", role: "Warm background — pet & lifestyle sections", dark: false },
  { name: "Clay", token: "clay", hex: "#8F5530", role: "Pets accent on light & linen", dark: true },
  { name: "Amber", token: "amber", hex: "#E0A878", role: "Pets accent on dark", dark: false },
  { name: "Cream", token: "cream", hex: "#EDE6DA", role: "Pet Spa & Care background", dark: false },
  { name: "Bronze", token: "bronze", hex: "#6E5B3E", role: "Care accent on light", dark: true },
];

const CONTRAST = [
  { pair: "Charcoal on Off-White", ratio: "15.2", pass: "AAA" },
  { pair: "Stone (secondary) on Off-White", ratio: "7.1", pass: "AAA" },
  { pair: "Premium Blue on Off-White", ratio: "6.9", pass: "AA" },
  { pair: "Off-White on Deep Navy", ratio: "17.3", pass: "AAA" },
  { pair: "Haze (secondary) on Deep Navy", ratio: "8.9", pass: "AAA" },
  { pair: "Sand on Deep Navy", ratio: "9.6", pass: "AAA" },
  { pair: "Teal on Deep Navy", ratio: "7.0", pass: "AAA" },
  { pair: "Teal on White", ratio: "2.7", pass: "Fail — not for text" },
  { pair: "Sand on Off-White", ratio: "1.8", pass: "Fail — not for text" },
  { pair: "Clay on Linen", ratio: "5.2", pass: "AA" },
  { pair: "Bark (secondary) on Linen", ratio: "6.6", pass: "AA" },
  { pair: "Amber on Deep Navy", ratio: "8.9", pass: "AAA" },
  { pair: "Bronze on Linen", ratio: "5.6", pass: "AA" },
];

const TYPE_SCALE = [
  { name: "Display", cls: "font-display text-display", spec: "Cormorant 400 · clamp 48→136px · lh 0.95 · −0.02em", sample: "Living water." },
  { name: "H1", cls: "font-display text-h1", spec: "Cormorant 400 · clamp 44→96px · lh 1.0", sample: "Living companions" },
  { name: "H2", cls: "font-display text-h2", spec: "Cormorant 400 · clamp 36→72px · lh 1.02", sample: "Designed around your space" },
  { name: "H3", cls: "font-display text-h3", spec: "Cormorant 400 · clamp 26→38px · lh 1.1", sample: "Custom feature wall" },
  { name: "Lead", cls: "text-lead text-fg-muted", spec: "Manrope 400 · 17→20px · lh 1.6", sample: "Every aquarium becomes part of the architecture." },
  { name: "Body", cls: "text-base", spec: "Manrope 400 · 16px · lh 1.6 · 60–70ch", sample: "Carefully designed around your space, lighting, interiors, lifestyle and the life within it." },
  { name: "Label", cls: "eyebrow text-accent", spec: "Manrope 600 · 12px · uppercase · 0.2em", sample: "Commercial Aquariums" },
];

const INDEX = ["Colour", "Typography", "Spacing & grid", "Buttons", "Navigation", "Labels & placeholders", "Cards", "Forms", "Motion", "Icons & imagery"];

const SPACING = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 200];

const BREAKPOINTS = [
  { name: "Mobile", range: "320 – 767px", note: "4-col grid · sticky Call / WhatsApp / Enquire bar" },
  { name: "Tablet (md)", range: "768 – 1023px", note: "12-col grid · action bar remains" },
  { name: "Laptop (lg)", range: "1024 – 1199px", note: "Floating WhatsApp · full-screen menu" },
  { name: "Desktop (nav)", range: "1200 – 1439px", note: "Inline navigation" },
  { name: "Wide (xl)", range: "1440px +", note: "Max container 1440px · cinematic layouts" },
];

const MOTION = [
  { token: "micro", value: "200ms", use: "Colour/opacity feedback on press & hover" },
  { token: "ui", value: "450ms", use: "Buttons, nav transitions, menus" },
  { token: "reveal", value: "1000–1300ms", use: "Headline line reveals, image clip reveals" },
  { token: "exit", value: "≈65% of enter", use: "Menus and overlays leave faster than they arrive" },
  { token: "ease-out-expo", value: "cubic-bezier(0.22, 1, 0.36, 1)", use: "All arrivals" },
  { token: "stagger", value: "60–90ms", use: "Lists and headline lines" },
];

const ICONS = [
  { Icon: Dog, label: "Dogs" },
  { Icon: Cat, label: "Cats" },
  { Icon: Bird, label: "Birds" },
  { Icon: Rabbit, label: "Small pets" },
  { Icon: Fish, label: "Fish & aquariums" },
  { Icon: PawPrint, label: "Pet care" },
  { Icon: Bath, label: "Pet bathing" },
  { Icon: Scissors, label: "Pet grooming" },
  { Icon: Truck, label: "Home delivery" },
  { Icon: Wrench, label: "Tank maintenance" },
];

/* ── Layout helpers ────────────────────────────────────────────────────── */

function DsSection({ number, title, intro, theme = "light", children }: { number: string; title: string; intro?: string; theme?: "light" | "dark"; children: ReactNode }) {
  return (
    <section data-theme={theme} aria-labelledby={`ds-${number}`} className="py-20 md:py-28">
      <div className="container-site">
        <div className="grid-site gap-y-6 border-t border-line pt-8">
          <p className="eyebrow col-span-4 text-accent tabular md:col-span-2">{number}</p>
          <div className="col-span-4 md:col-span-10">
            <h2 id={`ds-${number}`} className="font-display text-h2 text-fg">
              {title}
            </h2>
            {intro ? <p className="mt-4 max-w-[62ch] text-fg-muted">{intro}</p> : null}
          </div>
        </div>
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

function Panel({ theme, label, children, className }: { theme: "light" | "dark"; label: string; children: ReactNode; className?: string }) {
  return (
    <div data-theme={theme} className={cn("border border-line p-6 md:p-10", className)}>
      <p className="eyebrow mb-8 text-fg-muted">{label}</p>
      {children}
    </div>
  );
}

function NavPreview({ tone }: { tone: "overlay" | "solid" }) {
  const dark = tone === "overlay";
  return (
    <div data-theme={dark ? "dark" : "light"} className={cn("relative overflow-hidden", dark ? "" : "shadow-[0_1px_0_0_var(--line)]")}>
      {dark ? <Media id="heroAquatics" sizes="100vw" className="absolute inset-0 opacity-60" alt="" /> : null}
      {dark ? <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-abyss/70 to-abyss/30" /> : null}
      <div className={cn("relative flex items-center justify-between gap-6 px-6 md:px-8", dark ? "h-[5.5rem]" : "h-[4.25rem]")}>
        <Logo onDark={dark} compact={!dark} />
        <ul className="hidden items-center gap-7 nav:flex" aria-hidden="true">
          {primaryNav.map((n, i) => (
            <li key={n.path} className={cn("relative text-[0.8125rem] font-medium tracking-[0.04em]", i === 2 ? "opacity-100" : "opacity-80")}>
              {n.label}
              {i === 2 ? <span className="absolute inset-x-0 -bottom-1.5 h-px bg-current" /> : null}
            </li>
          ))}
        </ul>
        <span aria-hidden="true" className="hidden min-h-11 items-center bg-btn px-6 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-btn-fg md:inline-flex">
          {primaryCta.label}
        </span>
      </div>
    </div>
  );
}

/* ── Page ──────────────────────────────────────────────────────────────── */

export default function DesignSystem() {
  const { categories, reviews, sampleItem, sampleProject, enquiryForm } = useContent();

  return (
    <>
      <header data-theme="dark" className="relative isolate overflow-hidden pt-40 pb-20 md:pt-48 md:pb-28">
        <div aria-hidden="true" className="absolute inset-0 -z-10 grid grid-cols-3 opacity-40">
          <Media id="heroPets" sizes="34vw" className="h-full" alt="" />
          <Media id="heroAquatics" sizes="34vw" className="h-full" alt="" />
          <Media id="heroCare" sizes="34vw" className="h-full" alt="" />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-abyss via-abyss/70 to-abyss/40" />
        <div className="container-site">
          <Eyebrow number="P1">Design Foundation · Style Tile</Eyebrow>
          <TextReveal as="h1" onMount lines={["Living spaces.", "Living companions."]} className="mt-8 font-display text-display text-fg" lineClassName={(i) => (i === 1 ? "block italic font-light pl-[0.8em]" : "block")} />
          <p className="mt-10 max-w-[56ch] text-lead text-fg-muted">
            The visual language for Sri Sai Pets &amp; Aquarium: one premium brand, three connected pillars. Warm linen and clay for pet life,
            deep navy and teal for aquatic life, soft cream and bronze for pet care — on a shared editorial base of off-white, generous space and serif headlines.
          </p>
          <nav aria-label="Style tile sections" className="mt-10">
            <ul className="flex flex-wrap gap-x-8 gap-y-1 text-sm text-fg-muted">
              {INDEX.map((label, i) => (
                <li key={label}>
                  <a href={`#ds-${String(i + 1).padStart(2, "0")}`} className="inline-flex min-h-11 items-center transition-colors hover:text-fg">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {/* 01 Colour */}
      <DsSection number="01" title="Colour" intro="Mostly off-white and deep navy, with water as a restrained accent. Sections switch theme; components read semantic roles, so the same component works on light and dark.">
        <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3 lg:grid-cols-9">
          {PALETTE.map((c) => (
            <div key={c.token} className="flex flex-col bg-bg">
              <div className="aspect-[4/5] w-full border-b border-line shadow-[inset_0_0_0_1px_var(--line)]" style={{ backgroundColor: c.hex }} />
              <div className="flex flex-1 flex-col gap-1 p-4">
                <p className="font-display text-xl leading-tight text-fg">{c.name}</p>
                <p className="font-mono text-xs text-fg-muted">
                  {c.hex} · {c.token}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-fg-muted">{c.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-h3">Contrast (WCAG 2.2)</h3>
            <table className="mt-6 w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line-strong text-fg-muted">
                  <th scope="col" className="py-3 font-medium">
                    Pair
                  </th>
                  <th scope="col" className="py-3 text-right font-medium">
                    Ratio
                  </th>
                  <th scope="col" className="py-3 text-right font-medium">
                    Result
                  </th>
                </tr>
              </thead>
              <tbody>
                {CONTRAST.map((r) => (
                  <tr key={r.pair} className="border-b border-line">
                    <td className="py-3">{r.pair}</td>
                    <td className="py-3 text-right tabular">{r.ratio}:1</td>
                    <td className={cn("py-3 text-right", r.pass.startsWith("Fail") ? "text-error" : "text-fg")}>{r.pass}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid grid-cols-2 gap-4 self-start">
            <Panel theme="light" label="Light section">
              <p className="font-display text-3xl">Aa</p>
              <p className="mt-2 text-sm text-fg-muted">bg canvas · fg ink</p>
              <p className="mt-6 text-sm text-accent">Accent → Premium Blue</p>
            </Panel>
            <Panel theme="dark" label="Dark section">
              <p className="font-display text-3xl">Aa</p>
              <p className="mt-2 text-sm text-fg-muted">bg abyss · fg canvas</p>
              <p className="mt-6 text-sm text-accent">Accent → Sand</p>
            </Panel>
          </div>
        </div>
      </DsSection>

      {/* 02 Typography */}
      <DsSection number="02" title="Typography" intro="Cormorant Garamond for editorial headlines, Manrope for reading and interface. Large contrast between the two; italic light for a single emphasised line.">
        <div className="divide-y divide-line border-y border-line">
          {TYPE_SCALE.map((t) => (
            <div key={t.name} className="grid gap-4 py-8 md:grid-cols-[12rem_1fr] md:items-baseline">
              <div>
                <p className="eyebrow text-fg">{t.name}</p>
                <p className="mt-2 text-xs text-fg-muted">{t.spec}</p>
              </div>
              <p className={cn(t.cls, "min-w-0 break-words")}>{t.sample}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          <div>
            <p className="eyebrow text-fg-muted">Statistic</p>
            <p className="mt-4 font-display text-[5rem] leading-none tabular">
              <Value value="[XX]" />
              <span className="text-accent">+</span>
            </p>
            <p className="mt-3 text-sm text-fg-muted">Projects completed — placeholder until verified</p>
          </div>
          <div>
            <p className="eyebrow text-fg-muted">Emphasis</p>
            <p className="mt-4 font-display text-h2">
              We design <span className="italic font-light">living</span> environments.
            </p>
          </div>
          <div>
            <p className="eyebrow text-fg-muted">Caption</p>
            <p className="mt-4 border-t border-line pt-3 text-xs text-fg-muted">Planted aquarium detail · Illustrative image</p>
          </div>
        </div>
      </DsSection>

      {/* 03 Spacing & grid */}
      <DsSection number="03" title="Spacing & grid" intro="An 8-point scale with generous section rhythm (96px mobile → 200px desktop). 12-column grid, 1440px container, fluid 20→48px gutters.">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-3">
            {SPACING.map((s) => (
              <div key={s} className="flex items-center gap-4">
                <span className="w-12 text-right text-xs text-fg-muted tabular">{s}</span>
                <span className="min-w-0 flex-1">
                  <span className="block h-3 bg-current/80" style={{ width: `${(s / 200) * 100}%` }} />
                </span>
              </div>
            ))}
          </div>
          <div>
            <div className="relative h-56 border border-line">
              <div className="grid-site absolute inset-0 px-4">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div key={i} className={cn("h-full bg-mist/70", i >= 4 && "hidden md:block")} />
                ))}
              </div>
              <p className="absolute bottom-3 left-4 text-xs text-fg-muted">4 columns &lt; 768px · 12 columns ≥ 768px</p>
            </div>
            <table className="mt-8 w-full text-left text-sm">
              <tbody>
                {BREAKPOINTS.map((b) => (
                  <tr key={b.name} className="border-b border-line align-top">
                    <th scope="row" className="py-3 pr-4 font-medium">
                      {b.name}
                    </th>
                    <td className="py-3 pr-4 text-fg-muted tabular whitespace-nowrap">{b.range}</td>
                    <td className="py-3 text-fg-muted">{b.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </DsSection>

      {/* 04 Buttons */}
      <DsSection number="04" title="Buttons" intro="Sharp-edged and quiet. One primary action per view; secondary is a hairline outline; text links carry an underline that retracts on hover. 48–56px tall for touch.">
        <div className="grid gap-4 lg:grid-cols-2">
          {(["light", "dark"] as const).map((theme) => (
            <Panel key={theme} theme={theme} label={theme === "light" ? "On light" : "On dark"}>
              <div className="flex flex-wrap items-center gap-4">
                <Button href="/contact" size="lg">
                  Start Your Project
                </Button>
                <Button href="/aquatics" variant="secondary" size="lg">
                  Explore Our Work
                </Button>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button href={whatsappUrlFor("general")} icon={<WhatsAppIcon />}>
                  WhatsApp Us
                </Button>
                <Button variant="secondary" disabled>
                  Disabled
                </Button>
                <Button href="/aquatics" variant="text">
                  Explore Projects
                </Button>
              </div>
            </Panel>
          ))}
        </div>
      </DsSection>

      {/* 05 Navigation */}
      <DsSection number="05" title="Navigation" intro="Transparent over the hero, then a compact off-white bar with a light backdrop after 80px of scroll. Below 1200px a full-screen menu; below 1024px a sticky Call · WhatsApp · Enquire bar.">
        <div className="flex flex-col gap-4">
          <NavPreview tone="overlay" />
          <NavPreview tone="solid" />
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <Panel theme="dark" label="Mobile menu (open)">
            <ul className="border-t border-line">
              {primaryNav.slice(0, 4).map((n, i) => (
                <li key={n.path} className="flex items-baseline justify-between border-b border-line py-3 font-display text-[2rem] leading-none">
                  <span className={i === 0 ? "italic" : undefined}>{n.label}</span>
                  <span className="eyebrow text-accent tabular">{String(i + 1).padStart(2, "0")}</span>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel theme="light" label="Mobile action bar">
            <div data-theme="dark" className="flex divide-x divide-line border border-line">
              {["Call", "WhatsApp", "Enquire"].map((l, i) => (
                <span key={l} className={cn("flex min-h-16 flex-1 items-center justify-center text-[0.6875rem] font-semibold uppercase tracking-[0.16em]", i === 2 && "bg-canvas text-abyss")}>
                  {l}
                </span>
              ))}
            </div>
            <p className="mt-6 text-sm text-fg-muted">Resize this window below 1024px to use the live bar.</p>
          </Panel>
        </div>
      </DsSection>

      {/* 06 Labels & placeholders */}
      <DsSection number="06" title="Labels & placeholders" intro="Missing business facts are never invented. They appear as dashed tags and block a launch build until replaced. Real Sri Sai images are labelled with their source; temporary stock is tracked in the image registry.">
        <div className="grid gap-4 lg:grid-cols-3">
          <Panel theme="light" label="Section labels">
            <div className="flex flex-col gap-6">
              <Eyebrow number="02">Explore our world</Eyebrow>
              <Eyebrow>Customer Voices</Eyebrow>
              <p className="eyebrow flex items-center gap-3 text-fg-muted">
                <span className="size-1.5 rounded-full bg-clay" /> Pets <span className="ml-3 size-1.5 rounded-full bg-[var(--color-current)]" /> Aquatics <span className="ml-3 size-1.5 rounded-full bg-bronze" /> Care
              </p>
              <Hairline />
              <p className="text-sm text-fg-muted">
                Section numbering · world markers (clay = Pets, teal = Aquatics, bronze = Care) · thin dividers · small caps labels
              </p>
            </div>
          </Panel>
          <Panel theme="light" label="Business placeholders">
            <dl className="grid grid-cols-2 gap-4 text-sm">
              {["[WHATSAPP]", "[EMAIL]", "[PRICE]", "[SIZE]", "[PROJECT NAME]", "[XX]+ Projects"].map((v) => (
                <div key={v}>
                  <dt className="sr-only">Placeholder</dt>
                  <dd>
                    <Value value={v.replace("+ Projects", "")} />
                    {v.includes("Projects") ? <span className="ml-1">+ Projects</span> : null}
                  </dd>
                </div>
              ))}
            </dl>
          </Panel>
          <Panel theme="dark" label="Image states">
            <div className="grid grid-cols-2 gap-3">
              <div className="relative">
                <Media id="igKitten" sizes="200px" aspect="aspect-square" />
                <p className="absolute bottom-2 right-2 bg-abyss/75 px-2 py-1 text-[0.625rem] text-canvas/85">Real · Instagram</p>
              </div>
              <Media id="storeFront" sizes="200px" aspect="aspect-square" />
            </div>
            <p className="mt-4 text-xs text-fg-muted">Left: real Sri Sai content · Right: “coming soon” placeholder frame. Stock photos carry an “Illustrative image” label and are never shown as Sri Sai’s own.</p>
          </Panel>
        </div>
      </DsSection>

      {/* 07 Cards */}
      <DsSection number="07" title="Cards" intro="Not a product grid. Categories are equal, immersive entry points; reviews are verbatim editorial quotes; items read like specification sheets; projects are case studies. Sharp frames, no drop shadows.">
        <p className="eyebrow mb-6 text-fg-muted">Category card — equal weight for Pets and Aquatics</p>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
          {categories.slice(0, 3).map((c) => (
            <CategoryCard key={c.slug} category={c} sizes="(min-width: 1024px) 440px, 50vw" />
          ))}
        </div>

        <p className="eyebrow mt-20 mb-6 text-fg-muted">Review card — verbatim Google review with its real star rating</p>
        <div data-theme="dark" className="grid gap-10 p-8 md:grid-cols-2 md:p-12">
          {reviews.slice(0, 2).map((r) => (
            <ReviewCard key={r.name} review={r} />
          ))}
        </div>

        <div className="mt-20 grid gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          <div>
            <p className="eyebrow mb-6 text-fg-muted">Item card</p>
            <ItemCard item={sampleItem} sizes="(min-width: 1024px) 520px, 100vw" />
          </div>
          <div>
            <p className="eyebrow mb-6 text-fg-muted">Project card</p>
            <ProjectCard project={sampleProject} sizes="(min-width: 1024px) 760px, 100vw" />
          </div>
        </div>
      </DsSection>

      {/* 08 Forms */}
      <DsSection number="08" title="Forms" intro="Underlined fields with visible labels, required marks and inline errors. Submitting opens WhatsApp with the enquiry pre-filled — no backend in V1.">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div>
            <Eyebrow>{enquiryForm.eyebrow}</Eyebrow>
            <h3 className="mt-6 font-display text-h2">
              {enquiryForm.titleLines[0]} <span className="italic font-light">{enquiryForm.titleLines[1]}</span>
            </h3>
          </div>
          <EnquiryForm />
        </div>
        <Panel theme="dark" label="Field states on dark" className="mt-16">
          <div className="grid gap-9 md:grid-cols-3">
            <TextField label="Name" required defaultValue="" placeholder="" />
            <TextField label="Phone / WhatsApp number" required defaultValue="12" error="Please enter a valid phone number (10–15 digits)."readOnly />
            <SelectField label="Type of enquiry" required options={enquiryForm.projectTypes} placeholder="Select one" />
          </div>
        </Panel>
      </DsSection>

      {/* 09 Motion */}
      <DsSection number="09" theme="dark" title="Motion" intro="Restraint: one or two moving elements per view, long soft decelerations, nothing that loops for attention. Everything settles instantly when the visitor prefers reduced motion.">
        <div className="grid gap-12 lg:grid-cols-2">
          <table className="w-full text-left text-sm">
            <tbody>
              {MOTION.map((m) => (
                <tr key={m.token} className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-4 font-medium">
                    {m.token}
                  </th>
                  <td className="py-3 pr-4 font-mono text-xs text-accent">{m.value}</td>
                  <td className="py-3 text-fg-muted">{m.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div>
            <TextReveal lines={["Headlines rise", "from behind a mask."]} className="font-display text-h2" lineClassName={(i) => (i === 1 ? "block italic font-light" : "block")} />
            <Media id="rimlessAquascape" sizes="(min-width: 1024px) 640px, 100vw" aspect="aspect-[16/9]" reveal className="mt-10" />
            <p className="mt-3 text-xs text-fg-muted">Image clip reveal · hero panels drift slowly; light beams only on the aquatic side; pointing at one world leans into it</p>
          </div>
        </div>
      </DsSection>

      {/* 10 Icons & imagery */}
      <DsSection number="10" title="Icons & imagery" intro="Lucide line icons at a single 1.5 stroke, always paired with a text label. Photography balances warm pet lifestyle with cool aquatic light. Real Sri Sai photos come first; placeholders state exactly which real photograph is needed.">
        <ul className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4 lg:grid-cols-8">
          {ICONS.map(({ Icon, label }) => (
            <li key={label} className="flex flex-col items-start gap-6 bg-bg p-5">
              <Icon aria-hidden="true" strokeWidth={1.5} className="size-6 text-accent" />
              <span className="text-sm">{label}</span>
            </li>
          ))}
        </ul>
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {(["storeAisle", "birds", "homePlanted"] as const).map((id) => (
            <figure key={id}>
              <Media id={id} sizes="(min-width: 768px) 33vw, 100vw" aspect="aspect-[4/5]" />
              <figcaption className="mt-3 flex items-center justify-between text-xs text-fg-muted">
                <span>{id === "storeAisle" ? "Real · Google profile" : "Temporary stock"}</span>
                <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="size-3.5" />
              </figcaption>
            </figure>
          ))}
        </div>
      </DsSection>
    </>
  );
}
