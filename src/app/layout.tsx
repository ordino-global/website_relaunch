import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { chrome } from "@/content/chrome";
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className="dark h-full antialiased">
      <body className="flex min-h-full flex-col bg-background text-foreground">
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
      </body>
    </html>
  );
}
