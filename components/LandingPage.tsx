import { Send } from "lucide-react";

type Locale = "ru" | "en";

const videos = [
  { src: "/assets/product-duo.mp4", type: "video/mp4" },
  { src: "/assets/product-7900.mp4", type: "video/mp4" },
];

const content = {
  ru: {
    purchase: "Приобрести",
    language: "EN",
    h1: "Fingaz Wetinator - увлажнитель для пальцев для виниловых диджеев и тёрнтейблистов",
    lead: "Это увлажнитель для пальцев для виниловых диджеев и тёрнтейблистов, созданный для уверенного контакта с винилом: достаточно добавить немного воды, и больше не нужно облизывать пальцы. Он дает лучшее сцепление с пластинкой, стабильный контроль во время скретча, битджагглинга и диджей-сета.",
    mountingEyebrow: "как крепится",
    mountingTitle: "Помещается в отверстие для 45-adapter",
    mountingText: "Fingaz Wetinator уверенно садится в отверстие для 45-adapter на Technics, Vestax и других вертушках. В комплекте - две специальные наклейки: можно закрепить его на корпусе проигрывателя, микшере, столе или в любом удобном месте.",
    priceEyebrow: "цена",
    unitPrice: "700 рублей / шт.",
    bundlePrice: "2 шт. - 1300 рублей",
    contactsLabel: "Контакты для заказа",
    delivery: "Отправка из Санкт-Петербурга любой курьерской службой за ваш счет.",
    collageLabel: "Коллаж Fingaz Wetinator",
    copyright: "© 2026",
  },
  en: {
    purchase: "Buy",
    language: "RU",
    h1: "Fingaz Wetinator - finger moisturizer for vinyl DJs and turntablists",
    lead: "This is a finger moisturizer for vinyl DJs and turntablists, made for confident vinyl contact: just add a little water and you no longer need to lick your fingers. It provides better grip on the record and stable control during scratching, beat juggling, and DJ sets.",
    mountingEyebrow: "how it mounts",
    mountingTitle: "Made to fit the standard 45 adapter",
    mountingText: "Fingaz Wetinator fits securely into the 45-adapter hole on Technics, Vestax, and other turntables. Two adhesive mounting pads are included, so it can also live on a turntable body, mixer, desk, or any convenient spot.",
    priceEyebrow: "price",
    unitPrice: "$9 per piece",
    bundlePrice: "2 pieces - $17",
    contactsLabel: "Order contacts",
    delivery: "Ships from Saint-Petersburg via any courier service at your expense.",
    collageLabel: "Fingaz Wetinator product collage",
    copyright: "© 2026",
  },
} as const;

export function LandingPage({ locale }: { locale: Locale }) {
  const copy = content[locale];
  const alternateHref = locale === "ru" ? "/en/" : "/";
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Fingaz Wetinator",
    description: copy.lead,
    image: "https://fingaz-wetinator.ru/assets/product-open.png",
    brand: { "@type": "Brand", name: "Fingaz Wetinator" },
    category: "DJ accessory",
    seller: {
      "@type": "Organization",
      name: "Fingaz Wetinator",
      url: "https://fingaz-wetinator.ru/",
      sameAs: ["https://t.me/djnizami"],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+7-995-590-81-43",
        contactType: "sales",
        availableLanguage: ["ru", "en"],
      },
    },
    offers: {
      "@type": "Offer",
      url: locale === "ru" ? "https://fingaz-wetinator.ru/" : "https://fingaz-wetinator.ru/en/",
      priceCurrency: locale === "ru" ? "RUB" : "USD",
      price: locale === "ru" ? "700" : "9",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  return (
    <main className="site-shell" lang={locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <header className="topbar" aria-label="Site navigation">
        <a className="brand-mark" href="#top" aria-label="Fingaz Wetinator">
          <img src="/assets/brand-wide.png" alt="Fingaz Wetinator" />
        </a>
        <a className="purchase-link" href="#price">{copy.purchase}</a>
        <a className="language-switch" href={alternateHref} hrefLang={locale === "ru" ? "en" : "ru"}>
          {copy.language}
        </a>
      </header>

      <section className="hero" id="top">
        <h1 className="visually-hidden">{copy.h1}</h1>
        <div className="hero-copy">
          <div className="hero-wordmark"><img src="/assets/brand-wordmark-tight.png" alt="Fingaz Wetinator" /></div>
          <a className="hero-purchase-link" href="#price">{copy.purchase}</a>
          <div className="hero-details"><p className="lead">{copy.lead}</p></div>
        </div>
      </section>

      <section className="materials-section" id="mounting">
        <div className="section-heading">
          <p className="eyebrow">{copy.mountingEyebrow}</p>
          <h2>{copy.mountingTitle}</h2>
        </div>
        <div className="story-grid"><p>{copy.mountingText}</p></div>
        <div className="video-grid" aria-label="Fingaz Wetinator videos">
          {videos.map((video) => (
            <div className="video-tile" key={video.src}>
              <video autoPlay muted loop playsInline preload="metadata">
                <source src={video.src} type={video.type} />
              </video>
            </div>
          ))}
        </div>
      </section>

      <section className="price-section" id="price">
        <div className="price-card">
          <p className="eyebrow">{copy.priceEyebrow}</p>
          <h2>{copy.unitPrice}</h2>
          <p className="bundle-price">{copy.bundlePrice}</p>
          <div className="order-contacts" aria-label={copy.contactsLabel}>
            <a href="tel:+79955908143">+7 995 590-81-43</a>
            <a className="telegram-order-link" href="https://t.me/djnizami" target="_blank" rel="noreferrer"><Send aria-hidden="true" size={18} strokeWidth={1.8} />@djnizami</a>
          </div>
          <p className="delivery-note">{copy.delivery}</p>
        </div>
        <div className="product-collage" aria-label={copy.collageLabel}>
          <img className="collage-main" src="/assets/product-open.png" alt="Fingaz Wetinator" />
          <img className="collage-top" src="/assets/product-pair-front.png" alt="Fingaz Wetinator" />
          <img className="collage-bottom" src="/assets/product-pair-angle.png" alt="Fingaz Wetinator" />
        </div>
      </section>

      <footer className="site-footer">
        <img className="footer-wordmark" src="/assets/brand-wordmark-tight.png" alt="Fingaz Wetinator" />
        <div className="footer-contacts">
          <a href="tel:+79955908143">+7 995 590-81-43</a>
          <a className="telegram-link" href="https://t.me/djnizami" target="_blank" rel="noreferrer" aria-label="Telegram @djnizami" title="Telegram @djnizami"><Send aria-hidden="true" size={18} strokeWidth={1.8} /></a>
          <a href="https://djnizami.ru" target="_blank" rel="noreferrer">djnizami.ru</a>
          <span>Saint-Petersburg</span>
        </div>
        <p>{copy.copyright}</p>
      </footer>
    </main>
  );
}