import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ordino.global"),
  title: {
    default: "Ordino | Virtual queuing for theme parks and attractions",
    template: "%s · Ordino",
  },
  description:
    "Ordino delivers virtual queuing and capacity management for theme parks, water parks, sports venues and cultural attractions. Complex made simple.",
  openGraph: {
    title: "Ordino | Virtual queuing for theme parks and attractions",
    description:
      "Virtual queuing and capacity management for attractions. Better flow, better engagement, better business.",
    siteName: "Ordino",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className="dark h-full antialiased">
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a
          href="#content"
          className="absolute -top-16 left-4 z-50 rounded-full bg-amber px-4 py-2 font-bold text-ink focus:top-4"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
