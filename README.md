# EdoraDesign — immersive Website

**Idee:** *Bir hediye nasıl doğar* – beim Scrollen füllt sich eine leere Hologramm-Tasche Blüte für Blüte bis zur Schleife (echte Bildsequenz aus dem Produktvideo); im Finale sammelt sich Blütenstaub zum Namen „Edora“.

Live: https://beki-byte.github.io/edora-design/

```bash
npm install
npm run dev       # Entwicklung
npm run build     # Ausgabe in dist/
```
Jeder Push auf `main` veröffentlicht automatisch (`.github/workflows/deploy.yml`).

## Aufbau
- Vite + React + TypeScript; Effekte aus `src/fx/` (Shader, Partikel, Bildsequenz, Text-Reveals, Cursor, Preloader) mit three.js, GSAP, Lenis.
- `src/experience.ts` – Regie: welche Szene wann läuft. `CONCEPT.md` – Konzept, Palette, Szenen-Tabelle.
- `src/data/products.ts` – Produkte, Optionen, **Preise** (`price: null` = „Fiyat için bize yazın“).
- `src/data/business.ts` – Adresse, Telefon, Links, Google-Bewertung, Öffnungszeiten (derzeit leer, nicht verifiziert).
- Bestellung: Warenkorb (lokal gespeichert) → Formular → fertige WhatsApp-Nachricht an +90 531 453 55 10. Keine Online-Zahlung, keine Speicherung auf einem Server.
- Geräte-Stufen: Desktop volle Effekte, Handy reduziert, „Bewegung reduzieren“ = ruhige Darstellung. Testen mit `?tier=low|mid|high`.

## Noch von der Inhaberin zu liefern
1. Originalfotos der Produkte (fünf der sechs Bilder sind Ausschnitte aus Google-Maps-Screenshots) → `public/img/<name>.webp` (~1100 px) und `<name>-sm.webp` (~550 px).
2. Preise, Öffnungszeiten, Rechtliches (gelb markiert im Fenster „Yasal bilgiler“/„Gizlilik“).
3. Produktnamen und -texte prüfen (Beispieltexte nach den Fotos).

## Credits
Alle Fotos und das Video stammen von EdoraDesign. Schriften: Instrument Serif, Manrope (SIL Open Font License).
