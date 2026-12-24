import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import SmoothScroll from "@/components/molecules/SmoothScroll";
import RESUME_DATA from "@/lib/cv.json";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const { basics } = RESUME_DATA;

const title = `${basics.name} | ${basics.label}`;
const description = `${basics.label} en ${basics.location.city}. Aplicaciones web empresariales, interfaces cuidadas y software de código libre.`;

export const metadata: Metadata = {
  metadataBase: new URL(basics.url),
  title,
  description,
  applicationName: basics.name,
  authors: [{ name: basics.name, url: basics.url }],
  creator: basics.name,
  keywords: [basics.name, basics.label, "React", "Next.js", "TypeScript", basics.location.city],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: basics.name,
    locale: "es_PA",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#5a473e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geist.className} min-h-screen wrap-anywhere antialiased`}>
        <SmoothScroll />
        <div className="mx-auto max-w-6xl px-3 md:px-8">{children}</div>
      </body>
    </html>
  );
}
