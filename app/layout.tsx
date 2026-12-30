import type { Metadata, Viewport } from "next";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "./globals.css";
import { site } from "./site";

const title = `${site.name} | Compassionate Home Care for Seniors`;
const url = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(url ? `https://${url}` : "http://localhost:3000"),
  title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { title, description: site.description, siteName: site.name, type: "website", url: "/" },
};

export const viewport: Viewport = { themeColor: "#1D4ED8" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
