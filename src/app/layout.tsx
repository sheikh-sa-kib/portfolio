import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

const title = "Shahriar Sakib, Software Engineer";
const description =
  "Full-stack software engineer at PlanPost AI in Dhaka, working with React, TypeScript, Node.js and PostgreSQL.";

export const metadata: Metadata = {
  metadataBase: new URL("https://shahriarsakib.vercel.app"),
  title,
  description,
  authors: [{ name: "Shahriar Sakib" }],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Shahriar Sakib",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#0c0c0e" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${mono.variable} antialiased`}>
      <body className="font-sans">
        {/* Wakes the free Render backend early; it sleeps after 15 idle minutes. */}
        <img src="https://event-booking-backend-rp8h.onrender.com/healthz" alt="" hidden />
        <img src="https://collab-notes-backend-awho.onrender.com/healthz" alt="" hidden />
        <img src="https://feature-flags-backend.onrender.com/healthz" alt="" hidden />
        <img src="https://error-tracking-backend-guca.onrender.com/healthz" alt="" hidden />
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
