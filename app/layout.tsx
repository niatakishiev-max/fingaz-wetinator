import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://fingaz-wetinator.ru"),
  title: "Fingaz Wetinator для виниловых диджеев и тёрнтейблистов",
  description: "Fingaz Wetinator - увлажнитель для пальцев для виниловых диджеев и тёрнтейблистов. Просто добавьте немного воды, и больше не нужно облизывать пальцы для уверенного контроля пластинки во время скретча и битджагглинга.",
  alternates: {
    canonical: "/",
    languages: { ru: "/", en: "/en/" },
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Fingaz Wetinator - увлажнитель для виниловых диджеев и тёрнтейблистов",
    description: "Добавьте немного воды для уверенного контроля пластинки во время скретча и битджагглинга.",
    url: "/",
    locale: "ru_RU",
    type: "website",
    images: [{ url: "/assets/product-open.png", width: 941, height: 1672, alt: "Fingaz Wetinator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fingaz Wetinator",
    description: "Увлажнитель для пальцев для виниловых диджеев и тёрнтейблистов.",
    images: ["/assets/product-open.png"],
  },
  icons: {
    icon: [{ url: "/favicon-120.png", type: "image/png", sizes: "120x120" }],
    shortcut: "/favicon-120.png",
    apple: "/favicon-120.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}