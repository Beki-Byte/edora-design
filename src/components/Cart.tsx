import { useState } from 'react';
import { useStore, type CartItem } from '../lib/store';
import { optionDefsFor } from '../lib/order';
import { formatPrice } from '../data/products';
import { scrollToId } from '../lib/ui';
import { CloseButton, Dialog } from './Dialog';

export function ItemSummary({ item }: { item: CartItem }) {
  const defs = optionDefsFor(item.productId);
  return (
    <ul className="item__opts">
      {defs.map((d) => item.options[d.key] && <li key={d.key}><span>{d.label}</span> {item.options[d.key]}</li>)}
      {!!item.extras?.length && <li><span>Süslemeler</span> {item.extras.join(', ')}</li>}
      {item.text.trim() && <li><span>{item.textLabel}</span> “{item.text.trim()}”</li>}
    </ul>
  );
}

function Item({ item, index }: { item: CartItem; index: number }) {
  const { remove, setQty, update } = useStore();
  const [edit, setEdit] = useState(false);
  const defs = optionDefsFor(item.productId);
  return (
    <li className="item">
      <img src={item.image} alt="" width="88" height="110" />
      <div className="item__body">
        <p className="item__no">N° {String(index + 1).padStart(2, '0')} · {formatPrice(item.price)}</p>
        <h3>{item.name}</h3>
        {!edit && <ItemSummary item={item} />}
        {edit && (
          <div className="item__edit">
            {defs.map((d) => (
              <label key={d.key} className="field field--sm">
                <span>{d.label}</span>
                <select value={item.options[d.key] ?? ''} onChange={(e) => update(item.uid, { options: { ...item.options, [d.key]: e.target.value } })}>
                  {d.choices.map((c) => <option key={c}>{c}</option>)}
                </select>
              </label>
            ))}
            <label className="field field--sm">
              <span>{item.textLabel}</span>
              <input type="text" value={item.text} maxLength={200} onChange={(e) => update(item.uid, { text: e.target.value })} />
            </label>
          </div>
        )}
        <div className="item__row">
          <div className="qty qty--sm" role="group" aria-label={`${item.name} adedi`}>
            <button type="button" onClick={() => setQty(item.uid, item.qty - 1)} disabled={item.qty <= 1} aria-label="Adedi azalt">−</button>
            <output aria-live="polite">{item.qty}</output>
            <button type="button" onClick={() => setQty(item.uid, item.qty + 1)} aria-label="Adedi artır">+</button>
          </div>
          <button type="button" className="u-link" onClick={() => setEdit((e) => !e)} aria-expanded={edit}>{edit ? 'Tamam' : 'Düzenle'}</button>
          <button type="button" className="u-link u-link--danger" onClick={() => remove(item.uid)}>Kaldır</button>
        </div>
      </div>
    </li>
  );
}

export function CartDrawer() {
  const { ui, setUi, items, count } = useStore();
  const close = () => setUi({ cart: false });
  const priced = items.length > 0 && items.every((i) => i.price != null);
  const total = items.reduce((s, i) => s + (i.price ?? 0) * i.qty, 0);

  return (
    <Dialog open={ui.cart} onClose={close} className="dlg--drawer" label="Sepet">
      <div className="drawer">
        <header className="drawer__head">
          <h2>Sepet <sup>{count}</sup></h2>
          <CloseButton onClick={close} />
        </header>
        {items.length === 0 ? (
          <div className="drawer__empty">
            <p className="drawer__big">Henüz <em>boş.</em></p>
            <p>Koleksiyondan bir tasarım seçin ya da kendi hediyenizi oluşturun.</p>
            <button type="button" className="pill pill--dark" onClick={() => (close(), setTimeout(() => scrollToId('koleksiyon'), 80))}><span>Koleksiyona git</span></button>
          </div>
        ) : (
          <>
            <ul className="drawer__list">
              {items.map((it, i) => <Item key={it.uid} item={it} index={i} />)}
            </ul>
            <footer className="drawer__foot">
              <div className="drawer__total">
                <span>Toplam</span>
                <strong>{priced ? formatPrice(total) : 'Talepten sonra bildirilir'}</strong>
              </div>
              <p className="fine">Bu adımda ödeme alınmaz. Talebiniz WhatsApp üzerinden EdoraDesign'a iletilir; fiyat ve teslimat size yazılı olarak bildirilir.</p>
              <button type="button" className="pill pill--dark pill--block" onClick={() => setUi({ cart: false, checkout: true })}><span>Sipariş talebi oluştur</span></button>
            </footer>
          </>
        )}
      </div>
    </Dialog>
  );
}
