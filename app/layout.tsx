import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Dead Companies — Startup Autopsy Archive",
    template: "%s | Dead Companies",
  },
  description:
    "A minimal archive of startup post-mortems. These companies raised money, shipped products, hired teams — and still failed. Study the lessons.",
  openGraph: {
    title: "Dead Companies — Startup Autopsy Archive",
    description:
      "102 startup case studies. Browse the graveyard, study the lessons.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
