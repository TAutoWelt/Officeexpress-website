import type { Metadata, Viewport } from "next";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Office Express | Сè за вашата канцеларија", template: "%s | Office Express" },
  description: "Каталози за канцелариски материјали, училишен прибор, мебел и подароци од Office Express, Кочани.",
  robots: { index: false, follow: false }, // prototype
};

export const viewport: Viewport = { themeColor: "#fafaf8" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mk">
      <body>
        <a href="#sodrzina" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-xl focus:bg-ink focus:px-5 focus:py-3 focus:text-white">
          Прескокни до содржината
        </a>
        <SmoothScroll />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
