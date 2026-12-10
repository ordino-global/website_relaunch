import type { Metadata } from "next";
import { FlavorSwitcher } from "@/components/flavor-switcher";
import { FlavorSync } from "@/components/flavor-sync";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { chrome } from "@/content/chrome";
import { DEFAULT_FLAVOR, FLAVOR_STORAGE_KEY } from "@/lib/flavor";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ordino.global"),
  title: {
    default: chrome.metadata.title.default,
    template: chrome.metadata.title.template,
  },
  description: chrome.metadata.description,
  openGraph: {
    title: chrome.metadata.openGraph.title,
    description: chrome.metadata.openGraph.description,
    siteName: chrome.metadata.openGraph.siteName,
    locale: "en_GB",
    type: "website",
  },
};

const flavorBoot = `(function(){try{var k=${JSON.stringify(FLAVOR_STORAGE_KEY)};var d=${JSON.stringify(DEFAULT_FLAVOR)};var lock=${JSON.stringify(process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_SHOW_FLAVOR_SWITCHER !== "true")};var f=lock?d:(localStorage.getItem(k)||d);if(f!=="ordino"&&f!=="flumina")f=d;document.documentElement.setAttribute("data-flavor",f);}catch(e){document.documentElement.setAttribute("data-flavor",${JSON.stringify(DEFAULT_FLAVOR)});}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className="dark h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: flavorBoot }} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <FlavorSync />
        <a
          href="#content"
          className="absolute -top-16 left-4 z-50 rounded-full bg-amber px-4 py-2 font-bold text-ink focus:top-4"
        >
          {chrome.skipToContent}
        </a>
        <SiteHeader />
        <main id="content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <div className="pointer-events-none fixed right-4 bottom-4 z-50 sm:right-5 sm:bottom-5">
          <div className="pointer-events-auto">
            <FlavorSwitcher />
          </div>
        </div>
      </body>
    </html>
  );
}
