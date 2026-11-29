import { useEffect, useState } from 'react';
import { useStore } from '../lib/store';
import { lockScroll, scrollToId } from '../lib/ui';

export const NAV = [
  { id: 'hikaye', label: 'Hikâye' },
  { id: 'koleksiyon', label: 'Koleksiyon' },
  { id: 'tasarla', label: 'Tasarla' },
  { id: 'atolye', label: 'Atölye' },
  { id: 'iletisim', label: 'İletişim' },
];

export function Nav() {
  const { count, setUi } = useStore();
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    if (!menu) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    window.addEventListener('keydown', onKey);
    return () => (lockScroll(false), window.removeEventListener('keydown', onKey));
  }, [menu]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenu(false);
    setTimeout(() => scrollToId(id), menu ? 80 : 0);
  };

  return (
    <>
      <header className={`nav ${menu ? 'is-open' : ''}`}>
        <a className="nav__logo" href="#ana-sayfa" onClick={go('ana-sayfa')} aria-label="EdoraDesign — başa dön" data-magnetic="0.2">
          <img src="./img/logo.png" alt="EdoraDesign" width="571" height="214" />
        </a>
        <nav className="nav__links" aria-label="Ana menü">
          {NAV.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} onClick={go(n.id)}>
              <sup>{String(i + 1).padStart(2, '0')}</sup>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="nav__right">
          <button type="button" className="nav__cart" data-cart-target onClick={() => setUi({ cart: true })} aria-label={`Sepeti aç, ${count} ürün`} data-magnetic="0.25">
            <span data-magnetic-inner>Sepet <b>({count})</b></span>
          </button>
          <button type="button" className="nav__menu" aria-expanded={menu} aria-controls="mmenu" onClick={() => setMenu((m) => !m)}>
            {menu ? 'Kapat' : 'Menü'}
          </button>
        </div>
      </header>
      <div id="mmenu" className={`mmenu ${menu ? 'is-open' : ''}`} aria-hidden={!menu} inert={!menu ? true : undefined}>
        <nav aria-label="Mobil menü">
          {NAV.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} onClick={go(n.id)} style={{ transitionDelay: `${menu ? 120 + i * 60 : 0}ms` }}>
              <small>{String(i + 1).padStart(2, '0')}</small>
              {n.label}
            </a>
          ))}
        </nav>
        <p className="mmenu__foot">Espiye — Giresun · Tüm illere kargo</p>
      </div>
    </>
  );
}
