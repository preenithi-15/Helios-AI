import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Helios AI — Automate Your Data Pipelines",
  description:
    "Helios AI is the next-generation AI data automation platform. Connect every source, orchestrate every workflow, and scale without limits.",
  metadataBase: new URL("https://heliosai.com"),
  openGraph: {
    title: "Helios AI — Automate Your Data Pipelines",
    description:
      "Next-generation AI data automation. Connect, orchestrate, and scale with zero friction.",
    url: "https://heliosai.com",
    siteName: "Helios AI",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Helios AI" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Helios AI — Automate Your Data Pipelines",
    description: "Next-generation AI data automation platform.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://heliosai.com" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#172B36",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
