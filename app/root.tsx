import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { Route } from "./+types/root";
import { site } from "~/config/site";
import { SiteShell } from "~/components/layout/SiteShell";
import { siteJsonLd } from "~/lib/seo";
import "./app.css";

import manropeLatin from "@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2?url";
import cormorantLatin from "@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2?url";
import cormorantItalicLatin from "@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2?url";

export const links: Route.LinksFunction = () => [
  // Preload only the latin files needed for the first screen (hero uses all three).
  { rel: "preload", href: manropeLatin, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "preload", href: cormorantLatin, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "preload", href: cormorantItalicLatin, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#071421" />
        <Meta />
        <Links />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: siteJsonLd() }} />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    // LazyMotion + m.* components keep the animation bundle small (only DOM animation features).
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <SiteShell>
          <Outlet />
        </SiteShell>
      </MotionConfig>
    </LazyMotion>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Something went wrong";
  let details = "Please refresh the page, or contact us on WhatsApp.";
  if (isRouteErrorResponse(error) && error.status === 404) {
    message = "Page not found";
    details = "The page you are looking for does not exist.";
  } else if (import.meta.env.DEV && error instanceof Error) {
    details = error.message;
  }
  return (
    <main data-theme="light" className="container-site section-y">
      <p className="eyebrow text-accent">{site.name}</p>
      <h1 className="mt-6 font-display text-h1">{message}</h1>
      <p className="mt-6 text-fg-muted">{details}</p>
    </main>
  );
}
