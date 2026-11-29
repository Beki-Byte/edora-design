// Brücke zwischen React-Oberfläche und den fx-Bausteinen (ein Lenis, ein Takt).
import { lockScroll as fxLock, getLenis } from '../fx/core.js';
import { tier } from '../fx/quality.js';

let locks = 0;
export function lockScroll(on: boolean) {
  locks = Math.max(0, locks + (on ? 1 : -1));
  fxLock(locks > 0);
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = getLenis() as { scrollTo: (t: Element, o?: object) => void } | null;
  if (lenis) lenis.scrollTo(el, { duration: 1.6 });
  else el.scrollIntoView({ behavior: tier === 'low' ? 'auto' : 'smooth', block: 'start' });
  history.replaceState(null, '', `#${id}`);
}

/** Ürün görseli sepet simgesine uçar. */
export function flyToCart(source: HTMLElement | null) {
  const target = document.querySelector<HTMLElement>('[data-cart-target]');
  const bump = () => {
    target?.classList.remove('bump');
    void target?.offsetWidth;
    target?.classList.add('bump');
  };
  if (!source || !target || tier === 'low') return bump();
  const a = source.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const ghost = source.cloneNode(true) as HTMLElement;
  ghost.removeAttribute('id');
  const size = Math.min(a.width, 200);
  const h = size * (a.height / a.width);
  Object.assign(ghost.style, {
    position: 'fixed', left: `${a.left + (a.width - size) / 2}px`, top: `${a.top + (a.height - h) / 2}px`,
    width: `${size}px`, height: `${h}px`, objectFit: 'cover', zIndex: '2147483000', pointerEvents: 'none',
    borderRadius: '999px 999px 0 0', margin: '0',
  } as Partial<CSSStyleDeclaration>);
  (document.querySelector('dialog[open]') ?? document.body).appendChild(ghost);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const anim = ghost.animate(
    [
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: `translate(${dx * 0.35}px, ${dy * 0.5 - 60}px) scale(.6) rotate(-6deg)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(.06) rotate(8deg)`, opacity: 0.3 },
    ],
    { duration: 850, easing: 'cubic-bezier(.5,0,.2,1)' },
  );
  anim.onfinish = () => (ghost.remove(), bump());
}
