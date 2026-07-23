const ruNav = ["Суть", "Как крепится", "Цена", "План"];
const enNav = ["Purpose", "Mounting", "Price", "Plan"];

const gallery = [
  {
    src: "/assets/product-open.png",
    alt: "Открытый Fingaz Wetinator с увлажняющей поверхностью",
    titleRu: "Всегда под рукой",
    titleEn: "Always within reach",
  },
  {
    src: "/assets/product-pair-front.png",
    alt: "Два Fingaz Wetinator с граффити-гравировкой",
    titleRu: "Деталь для сетапа",
    titleEn: "A setup detail",
  },
  {
    src: "/assets/product-pair-angle.png",
    alt: "Fingaz Wetinator под углом на сером фоне",
    titleRu: "Тактильный контроль",
    titleEn: "Tactile control",
  },
];

const stepsRu = [
  "Добавить фото Fingaz Wetinator в пакетиках: они станут основой блока покупки.",
  "Подтвердить точный канал заказа: Instagram, Telegram или форма на сайте.",
  "Добавить финальные условия доставки и оплаты для русской и английской версий.",
  "Собрать Git-портфолио, подключить домен и выпустить сайт с превью для соцсетей.",
];

const stepsEn = [
  "Add packaged Fingaz Wetinator photos as the foundation of the purchase section.",
  "Confirm the exact order channel: Instagram, Telegram, or a website form.",
  "Add final delivery and payment details for the Russian and English versions.",
  "Prepare the Git portfolio, connect a domain, and launch with social previews.",
];

function ruHref(item: string) {
  if (item === "Суть") return "#story";
  if (item === "Как крепится") return "#mounting";
  if (item === "Цена") return "#price";
  return "#plan";
}

function enHref(item: string) {
  if (item === "Purpose") return "#story";
  if (item === "Mounting") return "#mounting";
  if (item === "Price") return "#price";
  return "#plan";
}

export default function Home() {
  return (
    <main className="site-shell">
      <input className="language-toggle" id="language-toggle" type="checkbox" />
      <header className="topbar" aria-label="Site navigation">
        <a className="brand-mark" href="#top" aria-label="Fingaz Wetinator">
          <img src="/assets/brand-wordmark-black.png" alt="Fingaz Wetinator" />
        </a>
        <nav className="nav ru-copy" aria-label="Навигация по странице">
          {ruNav.map((item) => (
            <a key={item} href={ruHref(item)}>{item}</a>
          ))}
        </nav>
        <nav className="nav en-copy" aria-label="Page navigation">
          {enNav.map((item) => (
            <a key={item} href={enHref(item)}>{item}</a>
          ))}
        </nav>
        <label className="language-switch" htmlFor="language-toggle">
          <span className="ru-copy">EN</span>
          <span className="en-copy">RU</span>
        </label>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy ru-copy">
          <p className="eyebrow">ПИГЕ для виниловых диджеев и тернтейблистов</p>
          <div className="hero-wordmark"><img src="/assets/brand-wordmark-black.png" alt="Fingaz Wetinator" /></div>
          <p className="lead">
            Увлажнитель для пальцев для уверенного контакта с винилом. Больше не нужно облизывать пальцы: Fingaz Wetinator помогает держать контроль во время скретча, beat juggling и диджей-сета.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#price">Смотреть цену</a>
            <a className="secondary-action" href="#mounting">Как крепится</a>
          </div>
        </div>
        <div className="hero-copy en-copy">
          <p className="eyebrow">for DJs / turntablists / 45 adapter</p>
          <div className="hero-wordmark"><img src="/assets/brand-wordmark-black.png" alt="Fingaz Wetinator" /></div>
          <p className="lead">
            A finger moisturizer for confident vinyl contact. No more licking your fingers: Fingaz Wetinator supports controlled scratching, beat juggling, and DJ sets.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#price">View price</a>
            <a className="secondary-action" href="#mounting">How it mounts</a>
          </div>
        </div>
      </section>

      <section className="story-section" id="story">
        <div className="section-heading ru-copy">
          <p className="eyebrow">что это</p>
          <h2>Гигиеничный контроль винила без пауз в сете</h2>
        </div>
        <div className="section-heading en-copy">
          <p className="eyebrow">what it is</p>
          <h2>Hygienic vinyl control without breaking your set</h2>
        </div>
        <div className="story-grid">
          <p className="ru-copy">
            Fingaz Wetinator - это инструмент для диджеев и тернтейблистов, созданный по мотивам увлажняющих подушечек для пересчета купюр. Он дает лучшее сцепление с пластинкой, стабильный контроль в скретче и чистое решение для работы за вертушками.
          </p>
          <p className="en-copy">
            Fingaz Wetinator is a tool for DJs and turntablists, inspired by finger-moistening pads used for handling banknotes. It improves record grip, keeps scratching stable, and offers a cleaner way to work behind the decks.
          </p>
          <video className="motion-panel" src="/assets/brand-motion.mp4" autoPlay loop muted playsInline aria-label="Fingaz Wetinator brand motion" />
        </div>
      </section>

      <section className="materials-section" id="mounting">
        <div className="section-heading ru-copy">
          <p className="eyebrow">как крепится</p>
          <h2>Адаптирован под стандартный 45-adapter</h2>
        </div>
        <div className="section-heading en-copy">
          <p className="eyebrow">how it mounts</p>
          <h2>Made to fit the standard 45 adapter</h2>
        </div>
        <div className="story-grid">
          <p className="ru-copy">
            Fingaz Wetinator уверенно садится в отверстие для 45-adapter на Technics, Vestax и других вертушках. В комплекте - две специальные клейкие наклейки: можно закрепить его на корпусе проигрывателя, микшере, столе или в любом удобном месте.
          </p>
          <p className="en-copy">
            Fingaz Wetinator fits securely into the 45-adapter hole on Technics, Vestax, and other turntables. Two adhesive mounting pads are included, so it can also live on a turntable body, mixer, desk, or any convenient spot.
          </p>
        </div>
        <div className="gallery">
          {gallery.map((item) => (
            <article className="gallery-item" key={item.src}>
              <img src={item.src} alt={item.alt} />
              <h3 className="ru-copy">{item.titleRu}</h3>
              <h3 className="en-copy">{item.titleEn}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="price-section" id="price">
        <div className="price-card">
          <div className="ru-copy">
            <p className="eyebrow">цена</p>
            <h2>700 рублей за штуку</h2>
            <p>Блок заказа добавим сразу после фото товара в пакетиках и подтверждения контакта для заявок.</p>
            <a className="primary-action" href="#plan">Что осталось</a>
          </div>
          <div className="en-copy">
            <p className="eyebrow">price</p>
            <h2>$9 per piece</h2>
            <p>The order block will be added as soon as the packaged product photos and order contact are confirmed.</p>
            <a className="primary-action" href="#plan">What is next</a>
          </div>
        </div>
        <div className="product-collage" aria-label="Fingaz Wetinator product collage">
          <img className="collage-main" src="/assets/product-open.png" alt="Fingaz Wetinator open" />
          <img className="collage-top" src="/assets/product-pair-front.png" alt="Two Fingaz Wetinator pieces" />
          <img className="collage-bottom" src="/assets/product-pair-angle.png" alt="Fingaz Wetinator detail" />
        </div>
      </section>

      <section className="plan-section" id="plan">
        <div className="section-heading ru-copy">
          <p className="eyebrow">первичный план сайта</p>
          <h2>Собираем первую версию</h2>
        </div>
        <div className="section-heading en-copy">
          <p className="eyebrow">initial site plan</p>
          <h2>Building the first version</h2>
        </div>
        <ol className="plan-list ru-copy">
          {stepsRu.map((step) => <li key={step}>{step}</li>)}
        </ol>
        <ol className="plan-list en-copy">
          {stepsEn.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </section>
    </main>
  );
}