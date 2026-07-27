import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fingaz Wetinator - увлажнитель для пальцев для виниловых диджеев и тёрнтейблистов",
  description:
    "Fingaz Wetinator - увлажнитель для пальцев для виниловых диджеев и тёрнтейблистов. Просто добавьте немного воды, и больше не нужно облизывать пальцы для уверенного контроля пластинки во время скретча и битджагглинга.",
  openGraph: {
    title: "Fingaz Wetinator - уверенный контроль винила",
    description:
      "Увлажнитель для пальцев для виниловых диджеев и тёрнтейблистов. Добавьте немного воды и работайте с пластинкой уверенно.",
    locale: "ru_RU",
    type: "website",
  },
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



