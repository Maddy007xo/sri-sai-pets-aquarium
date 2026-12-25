import type { ReactNode } from "react";
import { useMatches } from "react-router";
import { NoahChat } from "~/components/chat/NoahChat";
import { MobileActionBar } from "./MobileActionBar";
import { Navbar, type NavTone } from "./Navbar";
import { SiteFooter } from "./SiteFooter";
import { SkipLink } from "./SkipLink";
import { WhatsAppFab } from "./WhatsAppFab";

/** Route modules can export `handle = { navTone: "overlay" }` for a dark hero. */
export interface RouteHandle {
  navTone?: NavTone;
}

export function SiteShell({ children }: { children: ReactNode }) {
  const matches = useMatches();
  const tone = [...matches].reverse().map((m) => (m.handle as RouteHandle | undefined)?.navTone).find(Boolean) ?? "solid";

  return (
    <>
      <SkipLink />
      <Navbar tone={tone} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
      <MobileActionBar />
      <WhatsAppFab />
      <NoahChat />
    </>
  );
}
