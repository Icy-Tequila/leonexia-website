import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { ProposalDialog } from "@/components/ProposalDialog";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight" });

export const metadata: Metadata = {
  title: { default: "Leonexia | Software development in the Philippines", template: "%s | Leonexia" },
  description:
    "We build websites, web and mobile apps, and workflow automation to help businesses operate better, serve customers, and grow online.",
  // Keeps the preview site out of Google. Remove this when moving to the official domain.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable}`}>
      <body className="font-sans antialiased">
        {/* Hidden until you press Tab: lets keyboard users jump past the menu. */}
        <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-white">Skip to content</a>
        <SiteNav />
        <main id="content" tabIndex={-1} className="outline-none">{children}</main>
        <SiteFooter />
        <ProposalDialog />
      </body>
    </html>
  );
}
