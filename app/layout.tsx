import "./globals.css";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import RESUME_DATA from "@/lib/cv.json";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const { basics } = RESUME_DATA;

export const metadata: Metadata = {
  title: `${basics.name} | ${basics.label}`,
  description: basics.summary,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geist.className} min-h-screen overflow-x-hidden wrap-anywhere antialiased`}>
        <div className="mx-auto max-w-5xl px-6 md:px-10">{children}</div>
      </body>
    </html>
  );
}
