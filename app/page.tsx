const ruNav = ["Р РЋРЎС“РЎвЂљРЎРЉ", "Р С™Р В°Р С” Р С”РЎР‚Р ВµР С—Р С‘РЎвЂљРЎРѓРЎРЏ", "Р В¦Р ВµР Р…Р В°", "Р СџР В»Р В°Р Р…"];
const enNav = ["Purpose", "Mounting", "Price", "Plan"];

const gallery = [
  {
    src: "/assets/product-open.png",
    alt: "Р С›РЎвЂљР С”РЎР‚РЎвЂ№РЎвЂљРЎвЂ№Р в„– Fingaz Wetinator РЎРѓ РЎС“Р Р†Р В»Р В°Р В¶Р Р…РЎРЏРЎР‹РЎвЂ°Р ВµР в„– Р С—Р С•Р Р†Р ВµРЎР‚РЎвЂ¦Р Р…Р С•РЎРѓРЎвЂљРЎРЉРЎР‹",
    titleRu: "Р вЂ™РЎРѓР ВµР С–Р Т‘Р В° Р С—Р С•Р Т‘ РЎР‚РЎС“Р С”Р С•Р в„–",
    titleEn: "Always within reach",
  },
  {
    src: "/assets/product-pair-front.png",
    alt: "Р вЂќР Р†Р В° Fingaz Wetinator РЎРѓ Р С–РЎР‚Р В°РЎвЂћРЎвЂћР С‘РЎвЂљР С‘-Р С–РЎР‚Р В°Р Р†Р С‘РЎР‚Р С•Р Р†Р С”Р С•Р в„–",
    titleRu: "Р вЂќР ВµРЎвЂљР В°Р В»РЎРЉ Р Т‘Р В»РЎРЏ РЎРѓР ВµРЎвЂљР В°Р С—Р В°",
    titleEn: "A setup detail",
  },
  {
    src: "/assets/product-pair-angle.png",
    alt: "Fingaz Wetinator Р С—Р С•Р Т‘ РЎС“Р С–Р В»Р С•Р С Р Р…Р В° РЎРѓР ВµРЎР‚Р С•Р С РЎвЂћР С•Р Р…Р Вµ",
    titleRu: "Р СћР В°Р С”РЎвЂљР С‘Р В»РЎРЉР Р…РЎвЂ№Р в„– Р С”Р С•Р Р…РЎвЂљРЎР‚Р С•Р В»РЎРЉ",
    titleEn: "Tactile control",
  },
];

const stepsRu = [
  "Р вЂќР С•Р В±Р В°Р Р†Р С‘РЎвЂљРЎРЉ РЎвЂћР С•РЎвЂљР С• Fingaz Wetinator Р Р† Р С—Р В°Р С”Р ВµРЎвЂљР С‘Р С”Р В°РЎвЂ¦: Р С•Р Р…Р С‘ РЎРѓРЎвЂљР В°Р Р…РЎС“РЎвЂљ Р С•РЎРѓР Р…Р С•Р Р†Р С•Р в„– Р В±Р В»Р С•Р С”Р В° Р С—Р С•Р С”РЎС“Р С—Р С”Р С‘.",
  "Р СџР С•Р Т‘РЎвЂљР Р†Р ВµРЎР‚Р Т‘Р С‘РЎвЂљРЎРЉ РЎвЂљР С•РЎвЂЎР Р…РЎвЂ№Р в„– Р С”Р В°Р Р…Р В°Р В» Р В·Р В°Р С”Р В°Р В·Р В°: Instagram, Telegram Р С‘Р В»Р С‘ РЎвЂћР С•РЎР‚Р СР В° Р Р…Р В° РЎРѓР В°Р в„–РЎвЂљР Вµ.",
  "Р вЂќР С•Р В±Р В°Р Р†Р С‘РЎвЂљРЎРЉ РЎвЂћР С‘Р Р…Р В°Р В»РЎРЉР Р…РЎвЂ№Р Вµ РЎС“РЎРѓР В»Р С•Р Р†Р С‘РЎРЏ Р Т‘Р С•РЎРѓРЎвЂљР В°Р Р†Р С”Р С‘ Р С‘ Р С•Р С—Р В»Р В°РЎвЂљРЎвЂ№ Р Т‘Р В»РЎРЏ РЎР‚РЎС“РЎРѓРЎРѓР С”Р С•Р в„– Р С‘ Р В°Р Р…Р С–Р В»Р С‘Р в„–РЎРѓР С”Р С•Р в„– Р Р†Р ВµРЎР‚РЎРѓР С‘Р в„–.",
  "Р РЋР С•Р В±РЎР‚Р В°РЎвЂљРЎРЉ Git-Р С—Р С•РЎР‚РЎвЂљРЎвЂћР С•Р В»Р С‘Р С•, Р С—Р С•Р Т‘Р С”Р В»РЎР‹РЎвЂЎР С‘РЎвЂљРЎРЉ Р Т‘Р С•Р СР ВµР Р… Р С‘ Р Р†РЎвЂ№Р С—РЎС“РЎРѓРЎвЂљР С‘РЎвЂљРЎРЉ РЎРѓР В°Р в„–РЎвЂљ РЎРѓ Р С—РЎР‚Р ВµР Р†РЎРЉРЎР‹ Р Т‘Р В»РЎРЏ РЎРѓР С•РЎвЂ РЎРѓР ВµРЎвЂљР ВµР в„–.",
];

const stepsEn = [
  "Add packaged Fingaz Wetinator photos as the foundation of the purchase section.",
  "Confirm the exact order channel: Instagram, Telegram, or a website form.",
  "Add final delivery and payment details for the Russian and English versions.",
  "Prepare the Git portfolio, connect a domain, and launch with social previews.",
];

function ruHref(item: string) {
  if (item === "Р РЋРЎС“РЎвЂљРЎРЉ") return "#story";
  if (item === "Р С™Р В°Р С” Р С”РЎР‚Р ВµР С—Р С‘РЎвЂљРЎРѓРЎРЏ") return "#mounting";
  if (item === "Р В¦Р ВµР Р…Р В°") return "#price";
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
          <img src="/assets/brand-wide.png" alt="Fingaz Wetinator" />
        </a>
        <nav className="nav ru-copy" aria-label="Р СњР В°Р Р†Р С‘Р С–Р В°РЎвЂ Р С‘РЎРЏ Р С—Р С• РЎРѓРЎвЂљРЎР‚Р В°Р Р…Р С‘РЎвЂ Р Вµ">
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
          <p className="eyebrow">Р СџР ВР вЂњР вЂў Р Т‘Р В»РЎРЏ Р Р†Р С‘Р Р…Р С‘Р В»Р С•Р Р†РЎвЂ№РЎвЂ¦ Р Т‘Р С‘Р Т‘Р В¶Р ВµР ВµР Р† Р С‘ РЎвЂљР ВµРЎР‚Р Р…РЎвЂљР ВµР в„–Р В±Р В»Р С‘РЎРѓРЎвЂљР С•Р Р†</p>
          <img className="hero-wordmark" src="/assets/brand-wide.png" alt="Fingaz Wetinator" />
          <p className="lead">
            Р Р€Р Р†Р В»Р В°Р В¶Р Р…Р С‘РЎвЂљР ВµР В»РЎРЉ Р Т‘Р В»РЎРЏ Р С—Р В°Р В»РЎРЉРЎвЂ Р ВµР Р† Р Т‘Р В»РЎРЏ РЎС“Р Р†Р ВµРЎР‚Р ВµР Р…Р Р…Р С•Р С–Р С• Р С”Р С•Р Р…РЎвЂљР В°Р С”РЎвЂљР В° РЎРѓ Р Р†Р С‘Р Р…Р С‘Р В»Р С•Р С. Р вЂР С•Р В»РЎРЉРЎв‚¬Р Вµ Р Р…Р Вµ Р Р…РЎС“Р В¶Р Р…Р С• Р С•Р В±Р В»Р С‘Р В·РЎвЂ№Р Р†Р В°РЎвЂљРЎРЉ Р С—Р В°Р В»РЎРЉРЎвЂ РЎвЂ№: Fingaz Wetinator Р С—Р С•Р СР С•Р С–Р В°Р ВµРЎвЂљ Р Т‘Р ВµРЎР‚Р В¶Р В°РЎвЂљРЎРЉ Р С”Р С•Р Р…РЎвЂљРЎР‚Р С•Р В»РЎРЉ Р Р†Р С• Р Р†РЎР‚Р ВµР СРЎРЏ РЎРѓР С”РЎР‚Р ВµРЎвЂљРЎвЂЎР В°, beat juggling Р С‘ Р Т‘Р С‘Р Т‘Р В¶Р ВµР в„–-РЎРѓР ВµРЎвЂљР В°.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#price">Р РЋР СР С•РЎвЂљРЎР‚Р ВµРЎвЂљРЎРЉ РЎвЂ Р ВµР Р…РЎС“</a>
            <a className="secondary-action" href="#mounting">Р С™Р В°Р С” Р С”РЎР‚Р ВµР С—Р С‘РЎвЂљРЎРѓРЎРЏ</a>
          </div>
        </div>
        <div className="hero-copy en-copy">
          <p className="eyebrow">for DJs / turntablists / 45 adapter</p>
          <img className="hero-wordmark" src="/assets/brand-wide.png" alt="Fingaz Wetinator" />
          <p className="lead">
            A finger moisturizer for confident vinyl contact. No more licking your fingers: Fingaz Wetinator supports controlled scratching, beat juggling, and DJ sets.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#price">View price</a>
            <a className="secondary-action" href="#mounting">How it mounts</a>
          </div>
        </div>
        <div className="hero-media" aria-label="Product preview">
          <img src="/assets/product-open.png" alt="Fingaz Wetinator" />
        </div>
      </section>

      <section className="story-section" id="story">
        <div className="section-heading ru-copy">
          <p className="eyebrow">РЎвЂЎРЎвЂљР С• РЎРЊРЎвЂљР С•</p>
          <h2>Р вЂњР С‘Р С–Р С‘Р ВµР Р…Р С‘РЎвЂЎР Р…РЎвЂ№Р в„– Р С”Р С•Р Р…РЎвЂљРЎР‚Р С•Р В»РЎРЉ Р Р†Р С‘Р Р…Р С‘Р В»Р В° Р В±Р ВµР В· Р С—Р В°РЎС“Р В· Р Р† РЎРѓР ВµРЎвЂљР Вµ</h2>
        </div>
        <div className="section-heading en-copy">
          <p className="eyebrow">what it is</p>
          <h2>Hygienic vinyl control without breaking your set</h2>
        </div>
        <div className="story-grid">
          <p className="ru-copy">
            Fingaz Wetinator - РЎРЊРЎвЂљР С• Р С‘Р Р…РЎРѓРЎвЂљРЎР‚РЎС“Р СР ВµР Р…РЎвЂљ Р Т‘Р В»РЎРЏ Р Т‘Р С‘Р Т‘Р В¶Р ВµР ВµР Р† Р С‘ РЎвЂљР ВµРЎР‚Р Р…РЎвЂљР ВµР в„–Р В±Р В»Р С‘РЎРѓРЎвЂљР С•Р Р†, РЎРѓР С•Р В·Р Т‘Р В°Р Р…Р Р…РЎвЂ№Р в„– Р С—Р С• Р СР С•РЎвЂљР С‘Р Р†Р В°Р С РЎС“Р Р†Р В»Р В°Р В¶Р Р…РЎРЏРЎР‹РЎвЂ°Р С‘РЎвЂ¦ Р С—Р С•Р Т‘РЎС“РЎв‚¬Р ВµРЎвЂЎР ВµР С” Р Т‘Р В»РЎРЏ Р С—Р ВµРЎР‚Р ВµРЎРѓРЎвЂЎР ВµРЎвЂљР В° Р С”РЎС“Р С—РЎР‹РЎР‚. Р С›Р Р… Р Т‘Р В°Р ВµРЎвЂљ Р В»РЎС“РЎвЂЎРЎв‚¬Р ВµР Вµ РЎРѓРЎвЂ Р ВµР С—Р В»Р ВµР Р…Р С‘Р Вµ РЎРѓ Р С—Р В»Р В°РЎРѓРЎвЂљР С‘Р Р…Р С”Р С•Р в„–, РЎРѓРЎвЂљР В°Р В±Р С‘Р В»РЎРЉР Р…РЎвЂ№Р в„– Р С”Р С•Р Р…РЎвЂљРЎР‚Р С•Р В»РЎРЉ Р Р† РЎРѓР С”РЎР‚Р ВµРЎвЂљРЎвЂЎР Вµ Р С‘ РЎвЂЎР С‘РЎРѓРЎвЂљР С•Р Вµ РЎР‚Р ВµРЎв‚¬Р ВµР Р…Р С‘Р Вµ Р Т‘Р В»РЎРЏ РЎР‚Р В°Р В±Р С•РЎвЂљРЎвЂ№ Р В·Р В° Р Р†Р ВµРЎР‚РЎвЂљРЎС“РЎв‚¬Р С”Р В°Р СР С‘.
          </p>
          <p className="en-copy">
            Fingaz Wetinator is a tool for DJs and turntablists, inspired by finger-moistening pads used for handling banknotes. It improves record grip, keeps scratching stable, and offers a cleaner way to work behind the decks.
          </p>
          <video className="motion-panel" src="/assets/brand-motion.mp4" autoPlay loop muted playsInline aria-label="Fingaz Wetinator brand motion" />
        </div>
      </section>

      <section className="materials-section" id="mounting">
        <div className="section-heading ru-copy">
          <p className="eyebrow">Р С”Р В°Р С” Р С”РЎР‚Р ВµР С—Р С‘РЎвЂљРЎРѓРЎРЏ</p>
          <h2>Р С’Р Т‘Р В°Р С—РЎвЂљР С‘РЎР‚Р С•Р Р†Р В°Р Р… Р С—Р С•Р Т‘ РЎРѓРЎвЂљР В°Р Р…Р Т‘Р В°РЎР‚РЎвЂљР Р…РЎвЂ№Р в„– 45-adapter</h2>
        </div>
        <div className="section-heading en-copy">
          <p className="eyebrow">how it mounts</p>
          <h2>Made to fit the standard 45 adapter</h2>
        </div>
        <div className="story-grid">
          <p className="ru-copy">
            Fingaz Wetinator РЎС“Р Р†Р ВµРЎР‚Р ВµР Р…Р Р…Р С• РЎРѓР В°Р Т‘Р С‘РЎвЂљРЎРѓРЎРЏ Р Р† Р С•РЎвЂљР Р†Р ВµРЎР‚РЎРѓРЎвЂљР С‘Р Вµ Р Т‘Р В»РЎРЏ 45-adapter Р Р…Р В° Technics, Vestax Р С‘ Р Т‘РЎР‚РЎС“Р С–Р С‘РЎвЂ¦ Р Р†Р ВµРЎР‚РЎвЂљРЎС“РЎв‚¬Р С”Р В°РЎвЂ¦. Р вЂ™ Р С”Р С•Р СР С—Р В»Р ВµР С”РЎвЂљР Вµ - Р Т‘Р Р†Р Вµ РЎРѓР С—Р ВµРЎвЂ Р С‘Р В°Р В»РЎРЉР Р…РЎвЂ№Р Вµ Р С”Р В»Р ВµР в„–Р С”Р С‘Р Вµ Р Р…Р В°Р С”Р В»Р ВµР в„–Р С”Р С‘: Р СР С•Р В¶Р Р…Р С• Р В·Р В°Р С”РЎР‚Р ВµР С—Р С‘РЎвЂљРЎРЉ Р ВµР С–Р С• Р Р…Р В° Р С”Р С•РЎР‚Р С—РЎС“РЎРѓР Вµ Р С—РЎР‚Р С•Р С‘Р С–РЎР‚РЎвЂ№Р Р†Р В°РЎвЂљР ВµР В»РЎРЏ, Р СР С‘Р С”РЎв‚¬Р ВµРЎР‚Р Вµ, РЎРѓРЎвЂљР С•Р В»Р Вµ Р С‘Р В»Р С‘ Р Р† Р В»РЎР‹Р В±Р С•Р С РЎС“Р Т‘Р С•Р В±Р Р…Р С•Р С Р СР ВµРЎРѓРЎвЂљР Вµ.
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
            <p className="eyebrow">РЎвЂ Р ВµР Р…Р В°</p>
            <h2>700 РЎР‚РЎС“Р В±Р В»Р ВµР в„– Р В·Р В° РЎв‚¬РЎвЂљРЎС“Р С”РЎС“</h2>
            <p>Р вЂР В»Р С•Р С” Р В·Р В°Р С”Р В°Р В·Р В° Р Т‘Р С•Р В±Р В°Р Р†Р С‘Р С РЎРѓРЎР‚Р В°Р В·РЎС“ Р С—Р С•РЎРѓР В»Р Вµ РЎвЂћР С•РЎвЂљР С• РЎвЂљР С•Р Р†Р В°РЎР‚Р В° Р Р† Р С—Р В°Р С”Р ВµРЎвЂљР С‘Р С”Р В°РЎвЂ¦ Р С‘ Р С—Р С•Р Т‘РЎвЂљР Р†Р ВµРЎР‚Р В¶Р Т‘Р ВµР Р…Р С‘РЎРЏ Р С”Р С•Р Р…РЎвЂљР В°Р С”РЎвЂљР В° Р Т‘Р В»РЎРЏ Р В·Р В°РЎРЏР Р†Р С•Р С”.</p>
            <a className="primary-action" href="#plan">Р В§РЎвЂљР С• Р С•РЎРѓРЎвЂљР В°Р В»Р С•РЎРѓРЎРЉ</a>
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
          <p className="eyebrow">Р С—Р ВµРЎР‚Р Р†Р С‘РЎвЂЎР Р…РЎвЂ№Р в„– Р С—Р В»Р В°Р Р… РЎРѓР В°Р в„–РЎвЂљР В°</p>
          <h2>Р РЋР С•Р В±Р С‘РЎР‚Р В°Р ВµР С Р С—Р ВµРЎР‚Р Р†РЎС“РЎР‹ Р Р†Р ВµРЎР‚РЎРѓР С‘РЎР‹</h2>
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




