import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fingaz Wetinator | Vinyl control for DJs",
  description:
    "Bilingual one-page website for Fingaz Wetinator, a finger moisturizer for DJs and turntablists.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
