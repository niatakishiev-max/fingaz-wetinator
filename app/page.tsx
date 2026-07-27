import { Send } from "lucide-react";
const videos = [
  { src: "/assets/product-duo.mp4", type: "video/mp4" },
  { src: "/assets/product-7900.mp4", type: "video/mp4" },
];

export default function Home() {
  return (
    <main className="site-shell">
      <input className="language-toggle" id="language-toggle" type="checkbox" />
      <header className="topbar" aria-label="Site navigation">
        <a className="brand-mark" href="#top" aria-label="Fingaz Wetinator">
          <img src="/assets/brand-wide.png" alt="Fingaz Wetinator" />
        </a>
        <a className="purchase-link" href="#price">
          <span className="ru-copy">Приобрести</span>
          <span className="en-copy">Buy</span>
        </a>
        <label className="language-switch" htmlFor="language-toggle">
          <span className="ru-copy">EN</span>
          <span className="en-copy">RU</span>
        </label>
      </header>

      <section className="hero" id="top">
        <h1 className="visually-hidden">Fingaz Wetinator - увлажнитель для пальцев для виниловых диджеев и тёрнтейблистов</h1>
        <div className="hero-copy ru-copy">
          <div className="hero-wordmark"><img src="/assets/brand-wordmark-tight.png" alt="Fingaz Wetinator" /></div>
          <a className="hero-purchase-link" href="#price">Приобрести</a>
          <div className="hero-details">
            <p className="lead">
              Это увлажнитель для пальцев для виниловых диджеев и тёрнтейблистов, созданный для уверенного контакта с винилом: достаточно добавить немного воды, и больше не нужно облизывать пальцы. Он дает лучшее сцепление с пластинкой, стабильный контроль во время скретча, битджагглинга и диджей-сета.
            </p>
          </div>
        </div>
        <div className="hero-copy en-copy">
          <div className="hero-wordmark"><img src="/assets/brand-wordmark-tight.png" alt="Fingaz Wetinator" /></div>
          <a className="hero-purchase-link" href="#price">Buy</a>
          <div className="hero-details">
            <p className="lead">
              This is a finger moisturizer for vinyl DJs and turntablists, made for confident vinyl contact: just add a little water and you no longer need to lick your fingers. It provides better grip on the record and stable control during scratching, beat juggling, and DJ sets.
            </p>
          </div>
        </div>
      </section>

      <section className="materials-section" id="mounting">
        <div className="section-heading ru-copy">
          <p className="eyebrow">как крепится</p>
          <h2>Помещается в отверстие для 45-adapter</h2>
        </div>
        <div className="section-heading en-copy">
          <p className="eyebrow">how it mounts</p>
          <h2>Made to fit the standard 45 adapter</h2>
        </div>
        <div className="story-grid">
          <p className="ru-copy">
            Fingaz Wetinator уверенно садится в отверстие для 45-adapter на Technics, Vestax и других вертушках. В комплекте - две специальные наклейки: можно закрепить его на корпусе проигрывателя, микшере, столе или в любом удобном месте.
          </p>
          <p className="en-copy">
            Fingaz Wetinator fits securely into the 45-adapter hole on Technics, Vestax, and other turntables. Two adhesive mounting pads are included, so it can also live on a turntable body, mixer, desk, or any convenient spot.
          </p>
        </div>
        <div className="video-grid" aria-label="Fingaz Wetinator videos">
          {videos.map((video) => (
            <div className="video-tile" key={video.src}>
              <video autoPlay muted loop playsInline preload="auto">
                <source src={video.src} type={video.type} />
              </video>
            </div>
          ))}
        </div>
      </section>

      <section className="price-section" id="price">
        <div className="price-card">
          <div className="ru-copy">
            <p className="eyebrow">цена</p>
            <h2>700 рублей / шт.</h2>
            <p className="bundle-price">2 шт. - 1300 рублей</p>
            <div className="order-contacts" aria-label="Контакты для заказа">
              <a href="tel:+79955908143">+7 995 590-81-43</a>
              <a className="telegram-order-link" href="https://t.me/djnizami" target="_blank" rel="noreferrer"><Send aria-hidden="true" size={18} strokeWidth={1.8} />@djnizami</a>
            </div>
            <p className="delivery-note">Отправка из Санкт-Петербурга любой курьерской службой за ваш счет.</p>
          </div>
          <div className="en-copy">
            <p className="eyebrow">price</p>
            <h2>$9 per piece</h2>
            <p className="bundle-price">2 pieces - $17</p>
            <div className="order-contacts" aria-label="Order contacts">
              <a href="tel:+79955908143">+7 995 590-81-43</a>
              <a className="telegram-order-link" href="https://t.me/djnizami" target="_blank" rel="noreferrer"><Send aria-hidden="true" size={18} strokeWidth={1.8} />@djnizami</a>
            </div>
            <p className="delivery-note">Ships from Saint-Petersburg via any courier service at your expense.</p>
          </div>
        </div>
        <div className="product-collage" aria-label="Fingaz Wetinator product collage">
          <img className="collage-main" src="/assets/product-open.png" alt="Fingaz Wetinator open" />
          <img className="collage-top" src="/assets/product-pair-front.png" alt="Two Fingaz Wetinator pieces" />
          <img className="collage-bottom" src="/assets/product-pair-angle.png" alt="Fingaz Wetinator detail" />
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
        <p>© 2026</p>
      </footer>
    </main>
  );
}






