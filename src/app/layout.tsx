import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Outfit } from "next/font/google";
import type { ReactNode } from "react";
import { QuoteProvider } from "@/components/forms/QuoteProvider";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import FloatingActions from "@/components/layout/FloatingActions";
import Footer from "@/components/layout/footer/Footer";
import Header from "@/components/layout/header/Header";
import { classNames } from "@/lib/class-names";
import "./globals.css";

const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-display",
});

const bodyFont = Outfit({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Custom Candle Boxes — Design Candle Boxes To Impress Customers",
  description: "Custom printed candle boxes and packaging.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={classNames(displayFont.variable, bodyFont.variable)}
    >
      <body>
        <QuoteProvider>
          <AnnouncementBar />
          <Header />
          {children}
          <Footer />
          <FloatingActions />
        </QuoteProvider>
      </body>
    </html>
  );
}
