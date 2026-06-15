import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Standalone NORTH POLE shell. No global Nav/Footer — the product owns the whole
// page (it renders its own ProductNav + Footer). The font CSS variables are named
// to match what the product's inline styles read: var(--font-sans) / --font-mono.
const sans = Geist({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://jourdanlabs.com"),
  title: {
    default: "NORTH POLE — JourdanLabs",
    template: "%s | JourdanLabs",
  },
  description:
    "The whole workshop — idea in, finished and checked work out. It decides, plans, builds, checks its own work, and refuses to ship if it's wrong.",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body style={{ backgroundColor: "var(--bg)", color: "var(--text-primary)", minHeight: "100vh" }}>
        {children}
      </body>
    </html>
  );
}
