import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/app/providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "\uC5F4\uD488\uD0C0 | \uACF5\uBD80 \uC2DC\uAC04 \uCE21\uC815",
  description:
    "\uACE0\uB4F1\uD559\uC0DD\uC744 \uC704\uD55C \uACF5\uBD80 \uC2DC\uAC04 \uCE21\uC815 \uC571",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
