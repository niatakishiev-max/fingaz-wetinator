import type { Metadata } from "next";
import { LandingPage } from "@/components/LandingPage";

export const metadata: Metadata = {
  title: "Fingaz Wetinator for vinyl DJs and turntablists",
  description: "Fingaz Wetinator is a finger moisturizer for vinyl DJs and turntablists. Just add a little water and you no longer need to lick your fingers for confident record control during scratching and beat juggling.",
  alternates: {
    canonical: "/en/",
    languages: { ru: "/", en: "/en/" },
  },
  openGraph: {
    title: "Fingaz Wetinator for vinyl DJs and turntablists",
    description: "Add a little water for confident vinyl control during scratching and beat juggling.",
    url: "/en/",
    locale: "en_US",
    type: "website",
    images: [{ url: "/assets/product-open.png", width: 941, height: 1672, alt: "Fingaz Wetinator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fingaz Wetinator for vinyl DJs and turntablists",
    description: "Add a little water and you no longer need to lick your fingers for confident record control.",
    images: ["/assets/product-open.png"],
  },
};

export default function EnglishHome() {
  return <LandingPage locale="en" />;
}