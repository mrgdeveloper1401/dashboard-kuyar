// app/layout.tsx
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Providers } from "./providers";
import "./globals.css";

const dana = localFont({
  src: [
    {
      path: "../public/font/DanaFaNum-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/font/DanaFaNum-DemiBold.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-dana",
  display: "swap",
});

export const metadata: Metadata = {
  title: "کوی یار — محله‌ات، آشنا تر از همیشه",
  description:
    "پلتفرمی امن برای همسایگان جهت معامله، مشاوره محلی و اطلاع از اخبار محله",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={dana.className}>
      <body className="min-h-screen bg-ink-100 text-ink-900 font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
