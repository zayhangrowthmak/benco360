import type { Metadata } from "next";
import { Onest } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/app/components/SmoothScroll";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bencos 360 — From Operations to Outcomes. Human + AI.",
  description:
    "Bencos 360 is two things at once: an outsourcing and CX services business, and a SaaS/AI product portfolio (Weeve, Resilience360, Twine). Both, held in balance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${onest.variable} h-full antialiased`}>
      <body className="min-h-full bg-paper text-ink font-sans">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
