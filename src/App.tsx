import { useEffect } from 'react';
import { BUSINESS } from './data/business';
import { CATEGORIES, PRODUCTS } from './data/products';
import { useStore } from './lib/store';
import { scrollToId } from './lib/ui';
import { whatsappUrl } from './lib/order';
import { Nav } from './components/Nav';
import { Configurator } from './components/Configurator';
import { ProductDialog } from './components/ProductDialog';
import { CartDrawer } from './components/Cart';
import { Checkout } from './components/Checkout';
import { LegalDialog, MapBlock, Toast } from './components/Extras';
import { initExperience } from './experience';

const STEPS = ['Boş bir çanta.', 'Çiçek çiçek dolar.', 'Güller yerini bulur.', 'Dallar hacim verir.', 'Bir kurdeleyle tamam.'];

export default function App() {
  const { setUi } = useStore();

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    initExperience().then((c) => (cleanup = c));
    return () => cleanup?.();
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => (e.preventDefault(), scrollToId(id));

  return (
    <>
      <a className="skip" href="#koleksiyon">İçeriğe geç</a>
      <Nav />

      <main id="main">
        {/* SZENE 1 · HERO — Seiden-Shader, Riesen-Name über dem Produktfoto */}
        <section className="hero" id="ana-sayfa" data-theme-bg="#f4ede4" data-theme-fg="#1d1512">
          <div className="hero__bg" aria-hidden="true" />
          <div className="hero__meta">
            <span>Kişiye özel çiçek &amp; balon tasarım</span>
            <span>Espiye — Giresun</span>
            <span>Tüm illere kargo</span>
          </div>
          <figure className="hero__photo" data-speed="-0.12">
            <img src="./img/hologram.webp" alt="Mavi güller ve krem çiçeklerle hazırlanmış, mavi kurdeleli hologram hediye çantası" width="973" height="1031" fetchPriority="high" />
            <figcaption><span>N° 01</span> Hologram çanta</figcaption>
          </figure>
          <p className="hero__lead">
            Her detayında bir hikâye, <em>her tasarımında bir mutluluk.</em>
          </p>
          <h1 className="hero__title" aria-label="Edora">Edora</h1>
          <div className="hero__foot">
            <p className="hero__note">Çiçek, balon, peluş ve sürpriz kutu — kime gideceği düşünülerek, elde hazırlanır.</p>
            <a href="#hikaye" className="line-btn" onClick={go('hikaye')} data-magnetic="0.3">
              <span data-magnetic-inner>Hikâyeyi izle</span>
            </a>
            <span className="hero__scroll" aria-hidden="true">Kaydırın ↓</span>
          </div>
        </section>

        <div className="marquee fx-marquee" aria-hidden="true">
          <div>
            <span>Kişiye özel çiçek</span><i>✦</i><span>Balon tasarım</span><i>✦</i><span>Peluş hediyelik</span><i>✦</i><span>Sürpriz kutu</span><i>✦</i><span>Tüm illere kargo</span><i>✦</i>
          </div>
        </div>

        {/* SZENE 2 · MANIFEST — färbt sich beim Lesen ein */}
        <section className="manifest" data-theme-bg="#f4ede4" data-theme-fg="#1d1512">
          <p className="eyebrow">N° 01 — Yaklaşım</p>
          <p className="manifest__text">
            Bir hediye, söylenmemiş bir cümledir. Biz o cümleyi çiçeklerle, balonlarla ve küçük ayrıntılarla kuruyoruz; kime gideceğini bilerek, tek tek, elde.
          </p>
        </section>

        {/* SZENE 3 · HİKÂYE — gepinnte Bildsequenz: die Tasche füllt sich */}
        <section className="story" id="hikaye" data-theme-bg="#d5c7b6" data-theme-fg="#1d1512" aria-label="Bir hediye nasıl doğar">
          <div className="story__stage">
            <div className="story__seq" aria-hidden="true">
              <img className="story__poster" src="./seq/d/150.webp" alt="" />
            </div>
            <div className="story__head">
              <p className="eyebrow">N° 02 — Bir hediye nasıl doğar</p>
              <p className="story__hint">Kaydırdıkça siz kurarsınız.</p>
            </div>
            <ol className="story__steps">
              {STEPS.map((s, i) => (
                <li key={s}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {s}
                </li>
              ))}
            </ol>
            <div className="story__count" aria-hidden="true">
              <span className="story__num">01</span>
              <span className="story__total">/ 05</span>
            </div>
            <div className="story__bar" aria-hidden="true"><i /></div>
          </div>
        </section>

        {/* SZENE 4 · KOLEKSİYON — dunkel, horizontal */}
        <section className="work" id="koleksiyon" data-theme-bg="#1b1311" data-theme-fg="#f4ede4">
          <div className="work__head">
            <p className="eyebrow">N° 03 — Koleksiyon</p>
            <h2 className="h2" data-reveal>Atölyeden <em>çıkanlar</em></h2>
            <p className="work__note">Her tasarım renk, yazı ve not ile size göre uyarlanır.</p>
          </div>
          <div className="work__track">
            {PRODUCTS.map((p, i) => (
              <article className={`card card--${i % 3}`} key={p.id}>
                <button type="button" className="card__btn" onClick={() => setUi({ productId: p.id })} data-cursor="İncele" aria-label={`${p.name} — ayrıntılar`}>
                  <figure className="card__img" data-img-reveal={i % 2 ? 'left' : 'up'}>
                    <img src={`./img/${p.image}.webp`} alt={p.alt} loading="lazy" decoding="async" style={{ objectPosition: p.focus }} />
                  </figure>
                  <span className="card__meta">
                    <span>N° {String(i + 1).padStart(2, '0')}</span>
                    <span>{CATEGORIES.find((c) => c.id === p.category)?.label}</span>
                  </span>
                  <span className="card__name">{p.name}</span>
                  <span className="card__tag">{p.tagline}</span>
                </button>
              </article>
            ))}
            <article className="card card--end">
              <a href="#tasarla" onClick={go('tasarla')} className="card__end" data-cursor="Tasarla">
                <span className="eyebrow">Aradığınız yok mu?</span>
                <span className="card__endtitle">Kendi<br /><em>tasarımınız.</em></span>
                <span className="card__arrow" aria-hidden="true">→</span>
              </a>
            </article>
          </div>
        </section>

        {/* SZENE 5 · TASARLA — ruhig, hell */}
        <Configurator />

        {/* SZENE 6 · ATÖLYE */}
        <section className="atelier" id="atolye" data-theme-bg="#ece0d4" data-theme-fg="#1d1512">
          <div className="atelier__grid">
            <figure className="atelier__photo" data-img-reveal="circle">
              <img src="./img/vitrin.webp" alt="EdoraDesign vitrini: balonlu kutular, çiçek çantaları ve peluş hediyelikler" loading="lazy" />
            </figure>
            <div className="atelier__copy">
              <p className="eyebrow">N° 05 — Atölye</p>
              <h2 className="h2" data-reveal>Küçük bir atölye, <em>büyük jestler.</em></h2>
              <p data-reveal>
                EdoraDesign, Giresun'un Espiye ilçesinde kişiye özel hediye tasarımları hazırlar. Her tasarım siparişe göre, kime gideceği düşünülerek hazırlanır.
              </p>
            </div>
          </div>
          <ol className="cats">
            {CATEGORIES.map((c, i) => (
              <li key={c.id}>
                <span className="cats__no">{String(i + 1).padStart(2, '0')}</span>
                <span className="cats__name" data-reveal>{c.label}</span>
              </li>
            ))}
          </ol>
          <div className="facts">
            <div>
              <strong data-count="81">0</strong>
              <span>ile kargo — Giresun'dan tüm Türkiye'ye</span>
            </div>
            <div>
              <strong>{BUSINESS.rating.value}</strong>
              <span>Google puanı · {BUSINESS.rating.count} değerlendirme</span>
            </div>
          </div>
        </section>

        {/* SZENE 7 · FİNALE — Blütenstaub sammelt sich zum Namen */}
        <section className="finale" id="siparis" data-theme-bg="#1b1311" data-theme-fg="#f4ede4">
          <div className="finale__stage">
            <div className="finale__particles" aria-hidden="true" />
            <ol className="finale__caps" aria-hidden="true">
              <li><span>01</span>Dağınık parçalar,</li>
              <li><span>02</span>bir isimde buluşur,</li>
              <li><span>03</span>ve bir söze dönüşür.</li>
            </ol>
            <div className="finale__copy">
              <p className="eyebrow">N° 06 — Sıra sizde</p>
              <h2 className="finale__title" data-reveal>Hayalinizdeki hediyeyi <em>tasarlayın.</em></h2>
              <div className="finale__actions">
                <a className="pill" href={whatsappUrl('Merhaba EdoraDesign, bir hediye tasarımı hakkında bilgi almak istiyorum.')} target="_blank" rel="noopener noreferrer" data-magnetic="0.4">
                  <span data-magnetic-inner>WhatsApp'tan yazın</span>
                </a>
                <a className="line-btn line-btn--light" href="#koleksiyon" onClick={go('koleksiyon')}>
                  <span>Tasarımları keşfet</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* İLETİŞİM */}
        <section className="contact" id="iletisim" data-theme-bg="#1b1311" data-theme-fg="#f4ede4">
          <p className="eyebrow">N° 07 — İletişim</p>
          <dl className="contact__grid">
            <div>
              <dt>Adres</dt>
              <dd>
                <address>{BUSINESS.address.line1}<br />{BUSINESS.address.line2}</address>
              </dd>
            </div>
            <div>
              <dt>Telefon &amp; WhatsApp</dt>
              <dd><a className="u-link big" href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a></dd>
            </div>
            <div>
              <dt>Takip edin</dt>
              <dd className="contact__social">
                <a className="u-link" href={BUSINESS.links.instagram} target="_blank" rel="noopener noreferrer">Instagram — @edora.design</a>
                <a className="u-link" href={BUSINESS.links.facebook} target="_blank" rel="noopener noreferrer">Facebook — Edoradesign</a>
                <a className="u-link" href={BUSINESS.links.yandex} target="_blank" rel="noopener noreferrer">Yandex Haritalar — Yorumlar</a>
              </dd>
            </div>
            <div>
              <dt>Yol tarifi</dt>
              <dd><a className="u-link" href={BUSINESS.links.maps} target="_blank" rel="noopener noreferrer">Google Haritalar'da aç ↗</a></dd>
            </div>
          </dl>
          <MapBlock />
        </section>
      </main>

      <footer className="footer" data-theme-bg="#1b1311" data-theme-fg="#f4ede4">
        <p className="footer__giant" aria-hidden="true">Edora</p>
        <div className="footer__row">
          <span>© {new Date().getFullYear()} EdoraDesign · Espiye / Giresun</span>
          <button type="button" className="u-link" onClick={() => setUi({ legal: 'gizlilik' })}>Gizlilik</button>
          <button type="button" className="u-link" onClick={() => setUi({ legal: 'yasal' })}>Yasal bilgiler</button>
        </div>
      </footer>

      <ProductDialog />
      <CartDrawer />
      <Checkout />
      <LegalDialog />
      <Toast />
    </>
  );
}
