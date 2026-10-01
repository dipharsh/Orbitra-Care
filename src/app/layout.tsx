import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Orbitra Care | Premium AI-Powered Medical & Wellness Network",
  description: "Experience the future of medical diagnostics and care. Orbitra Care integrates machine learning diagnostics with senior clinical practitioners for preventative heart, skin, and neurological health.",
  keywords: ["premium healthcare", "AI diagnostics", "cardiology", "neurology", "dermatology", "orthopedics", "dentistry", "pediatrics", "preventative medicine"],
  authors: [{ name: "Orbitra Care" }],
  openGraph: {
    title: "Orbitra Care | Premium AI-Powered Medical & Wellness Network",
    description: "Experience the future of medical diagnostics and care. Orbitra Care integrates machine learning diagnostics with senior clinical practitioners for preventative heart, skin, and neurological health.",
    url: "https://orbitracare.com",
    siteName: "Orbitra Care",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Orbitra Care | Premium AI-Powered Medical & Wellness Network",
    description: "Experience the future of medical diagnostics and care. Orbitra Care integrates machine learning diagnostics with senior clinical practitioners for preventative heart, skin, and neurological health.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${cormorant.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        <SmoothScroll>
          <Navbar />
          <div className="flex-grow">
            {children}
          </div>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
