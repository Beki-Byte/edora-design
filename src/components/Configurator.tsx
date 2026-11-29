import { useRef, useState } from 'react';
import { BAG_LOOKS, CUSTOM_PRODUCT_ID, EXTRAS, PALETTES, POM_LOOKS, RIBBON_LOOKS, ROSE_LOOKS, type Look } from '../data/products';
import { useStore } from '../lib/store';
import { flyToCart } from '../lib/ui';
import { GiftLayers } from './GiftLayers';

const DEFAULTS = { bag: 'gumus', pom: 'krem', rose: 'mavi', ribbon: 'mavi' };
const lbl = (list: Look[], id: string) => list.find((l) => l.id === id)!.label;

function Swatches({ title, list, value, onChange }: { title: string; list: Look[]; value: string; onChange: (id: string) => void }) {
  return (
    <fieldset className="sw">
      <legend>
        <span>{title}</span>
        <b>{lbl(list, value)}</b>
      </legend>
      <div>
        {list.map((l) => (
          <label key={l.id} className={value === l.id ? 'on' : ''} title={l.label}>
            <input type="radio" name={title} checked={value === l.id} onChange={() => onChange(l.id)} />
            <i style={{ background: l.swatch }} aria-hidden="true" />
            <span className="sr-only">{l.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Configurator() {
  const { add, notify, setUi } = useStore();
  const [look, setLook] = useState(DEFAULTS);
  const [extras, setExtras] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const previewRef = useRef<HTMLDivElement>(null);
  const set = (k: keyof typeof DEFAULTS) => (id: string) => setLook((s) => ({ ...s, [k]: id }));

  const preset = PALETTES.find((p) => p.rose === look.rose && p.pom === look.pom && p.ribbon === look.ribbon);
  const dirty = JSON.stringify(look) !== JSON.stringify(DEFAULTS) || extras.length > 0 || !!name || !!message;
  const reset = () => (setLook(DEFAULTS), setExtras([]), setName(''), setMessage(''));

  const summary: [string, string][] = [
    ['Ambalaj', lbl(BAG_LOOKS, look.bag)],
    ['Çiçekler', lbl(POM_LOOKS, look.pom)],
    ['Güller', lbl(ROSE_LOOKS, look.rose)],
    ['Kurdele', lbl(RIBBON_LOOKS, look.ribbon)],
    ['Süsleme', extras.length ? extras.join(', ') : '—'],
    ['Çanta yazısı', name.trim() || '—'],
    ['Kart', message.trim() || '—'],
  ];

  const addToCart = () => {
    add({
      productId: CUSTOM_PRODUCT_ID,
      name: 'Özel Tasarım Çanta Aranjmanı',
      image: './layers/base.webp',
      price: null,
      options: { ambalaj: lbl(BAG_LOOKS, look.bag), cicek: lbl(POM_LOOKS, look.pom), gul: lbl(ROSE_LOOKS, look.rose), kurdele: lbl(RIBBON_LOOKS, look.ribbon) },
      extras,
      text: [name.trim() && `Çanta yazısı: ${name.trim()}`, message.trim() && `Kart: ${message.trim()}`].filter(Boolean).join(' · '),
      textLabel: 'Kişiselleştirme',
      qty: 1,
    });
    flyToCart(previewRef.current?.querySelector('.gift__base') as HTMLElement);
    notify('Tasarımınız sepete eklendi');
  };

  return (
    <section className="cfg" id="tasarla" data-theme-bg="#f4ede4" data-theme-fg="#1d1512" aria-labelledby="cfg-title">
      <header className="cfg__head">
        <p className="eyebrow">N° 04 — Tasarla</p>
        <h2 className="h2" id="cfg-title" data-reveal>Kendi hediyenizi <em>tasarlayın.</em></h2>
      </header>

      <div className="cfg__preview" ref={previewRef} data-cursor="-">
        <div className="cfg__arch">
          <GiftLayers look={look} alt="Seçimlerinize göre güncellenen hediye çantası önizlemesi" />
        </div>
        <div className={`cfg__card ${name || message ? 'is-filled' : ''}`} aria-hidden="true">
          <small>Sizin için</small>
          <strong>{name.trim() || 'İsim ya da yazı'}</strong>
          <p>{message.trim() || 'Kartınıza yazılacak mesaj burada görünür.'}</p>
        </div>
        {extras.length > 0 && (
          <ul className="cfg__extras" aria-label="Eklenen süslemeler">
            {extras.map((e) => <li key={e}>+ {e}</li>)}
          </ul>
        )}
        <p className="fine">Önizleme, gerçek ürün fotoğrafı üzerinde dijital olarak renklendirilir. Yazı ve süslemeler elde uygulanır.</p>
      </div>

      <form className="cfg__panel" onSubmit={(e) => (e.preventDefault(), addToCart())}>
        <fieldset className="presets">
          <legend>Hazır paletler</legend>
          {PALETTES.map((p, k) => (
            <label key={p.id} className={preset?.id === p.id ? 'on' : ''} style={{ ['--sw' as string]: p.accent }}>
              <input type="radio" name="palet" checked={preset?.id === p.id} onChange={() => setLook((s) => ({ ...s, rose: p.rose, pom: p.pom, ribbon: p.ribbon }))} />
              <span className="presets__no">{String(k + 1).padStart(2, '0')}</span>
              <span className="presets__name">{p.label}</span>
              <i aria-hidden="true" />
            </label>
          ))}
        </fieldset>
        <p className="presets__note" aria-live="polite">{preset ? preset.note : 'Size özel bir karışım.'}</p>

        <div className="cfg__sw">
          <Swatches title="Ambalaj" list={BAG_LOOKS} value={look.bag} onChange={set('bag')} />
          <Swatches title="Çiçekler" list={POM_LOOKS} value={look.pom} onChange={set('pom')} />
          <Swatches title="Güller" list={ROSE_LOOKS} value={look.rose} onChange={set('rose')} />
          <Swatches title="Kurdele" list={RIBBON_LOOKS} value={look.ribbon} onChange={set('ribbon')} />
        </div>

        <fieldset className="chips">
          <legend>Süslemeler <small>(isteğe bağlı)</small></legend>
          {EXTRAS.map((e) => (
            <label key={e} className={extras.includes(e) ? 'on' : ''}>
              <input type="checkbox" checked={extras.includes(e)} onChange={() => setExtras((s) => (s.includes(e) ? s.filter((x) => x !== e) : [...s, e]))} />
              {e}
            </label>
          ))}
        </fieldset>

        <label className="field">
          <span>Çanta üzerindeki isim / yazı</span>
          <input type="text" value={name} maxLength={32} placeholder="Örn. Canım Anneme" onChange={(e) => setName(e.target.value)} />
        </label>
        <label className="field">
          <span>Kart mesajı</span>
          <textarea value={message} maxLength={140} rows={2} placeholder="Sevdiğinize iletmek istediğiniz not" onChange={(e) => setMessage(e.target.value)} />
          <small className="field__count">{message.length}/140</small>
        </label>

        <div className="cfg__summary" aria-live="polite">
          <h3>Seçiminiz</h3>
          <dl>
            {summary.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>

        <div className="cfg__actions">
          <button type="submit" className="pill pill--dark"><span>Tasarımı sepete ekle</span></button>
          <button type="button" className="u-link" onClick={reset} disabled={!dirty}>Sıfırla</button>
          <button type="button" className="u-link" onClick={() => setUi({ cart: true })}>Sepeti gör</button>
        </div>
      </form>
    </section>
  );
}
