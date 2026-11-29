import { useState } from 'react';
import { BUSINESS } from '../data/business';
import { useStore } from '../lib/store';
import { CloseButton, Dialog } from './Dialog';

export function Toast() {
  const { toast } = useStore();
  return <div className={`toast ${toast ? 'is-on' : ''}`} role="status" aria-live="polite">{toast}</div>;
}

export function MapBlock() {
  const [on, setOn] = useState(false);
  return (
    <div className="map">
      {on ? (
        <iframe title="EdoraDesign konumu — Google Haritalar" src={BUSINESS.links.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <button type="button" className="map__cover" onClick={() => setOn(true)} data-cursor="Harita">
          <span className="map__coords">40.9498° K — 38.7194° D</span>
          <span className="map__label">Haritayı göster</span>
          <span className="map__small">Harita, Google'dan yüklenir.</span>
        </button>
      )}
    </div>
  );
}

const TODO = ({ children }: { children: string }) => <mark className="todo">[{children}]</mark>;

export function LegalDialog() {
  const { ui, setUi } = useStore();
  const close = () => setUi({ legal: null });
  return (
    <Dialog open={!!ui.legal} onClose={close} className="dlg--legal" label={ui.legal === 'yasal' ? 'Yasal bilgiler' : 'Gizlilik'}>
      <div className="legal">
        <CloseButton onClick={close} />
        {ui.legal === 'gizlilik' && (
          <>
            <h2>Gizlilik</h2>
            <p className="legal__note">Bu metin bir taslaktır. Yayına almadan önce işletme tarafından gözden geçirilmeli ve KVKK aydınlatma metniyle tamamlanmalıdır.</p>
            <h3>Hangi veriler işlenir?</h3>
            <p>Sepetiniz ve sipariş formuna yazdığınız bilgiler yalnızca kendi tarayıcınızda saklanır. Bu site sunucuya sipariş kaydı göndermez ve çerezle izleme yapmaz.</p>
            <h3>Sipariş talebi</h3>
            <p>“Talebi WhatsApp ile gönder” düğmesine bastığınızda özetiniz WhatsApp uygulamasına aktarılır. Mesajı siz gönderene kadar bilgileriniz EdoraDesign'a ulaşmaz.</p>
            <h3>Harita</h3>
            <p>İletişim bölümündeki harita yalnızca “Haritayı göster” düğmesine bastığınızda Google'dan yüklenir.</p>
            <h3>Veri sorumlusu</h3>
            <p><TODO>Veri sorumlusunun unvanı ve iletişim bilgileri işletme tarafından eklenecek</TODO></p>
          </>
        )}
        {ui.legal === 'yasal' && (
          <>
            <h2>Yasal bilgiler</h2>
            <p className="legal__note">Aşağıdaki alanlar işletme sahibi tarafından doldurulmalıdır. Doğrulanmamış hiçbir bilgi eklenmemiştir.</p>
            <dl>
              <div><dt>İşletme adı</dt><dd>EdoraDesign</dd></div>
              <div><dt>Adres</dt><dd>{BUSINESS.address.line1}, {BUSINESS.address.line2}</dd></div>
              <div><dt>Telefon</dt><dd>{BUSINESS.phoneDisplay}</dd></div>
              <div><dt>Ticari unvan / işletme sahibi</dt><dd><TODO>Eklenecek</TODO></dd></div>
              <div><dt>Vergi dairesi ve numarası</dt><dd><TODO>Eklenecek</TODO></dd></div>
              <div><dt>E-posta</dt><dd><TODO>Eklenecek</TODO></dd></div>
              <div><dt>Teslimat ve iade koşulları</dt><dd><TODO>Eklenecek — kişiye özel ürünlerde iade koşulları ayrıca belirtilmelidir</TODO></dd></div>
              <div><dt>Mesafeli satış bilgilendirmesi</dt><dd><TODO>Çevrim içi ödeme eklendiğinde zorunludur</TODO></dd></div>
            </dl>
          </>
        )}
      </div>
    </Dialog>
  );
}
