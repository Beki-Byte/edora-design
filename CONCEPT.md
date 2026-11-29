# EdoraDesign — Konzept

## Die große Idee
**„Bir hediye nasıl doğar"** – Man scrollt und baut dabei selbst ein Geschenk: Aus einer leeren
Hologramm-Tasche wird Blüte für Blüte, Rose für Rose bis zur Schleife das fertige Arrangement
(echte Bildsequenz aus dem Produktvideo, gepinnt, vollflächig). Am Ende zerfällt alles zu Blütenstaub,
der sich zum Namen „Edora" sammelt und zu einem Ring schließt – das Versprechen.

Physisch auf dem Bildschirm: die gepinnte Bildsequenz (450 vh) und die Partikel-Szene im Finale.

## Stimmung
warm · redaktionell · still-luxuriös · handgemacht · zärtlich

## Palette (dunkel → hell + Akzent)
| Rolle | Hex |
|---|---|
| Espresso (Nacht-Kapitel) | `#1b1311` |
| Altrosé tief | `#5a3a36` |
| Puder | `#dcc1b3` |
| Elfenbein (Tag-Kapitel) | `#f4ede4` |
| Akzent Altrosé | `#b9776c` (max. 5 % der Fläche, Kursivwörter, Zähler) |
| Bühne (Videogrund) | `#d5c7b6` |

## Schriften (lokal, latin-ext für Türkisch)
- Display: **Instrument Serif** (+ Kursive für Akzentwörter) – schmal, redaktionell, passt zur feinen Logo-Serife
- Text: **Manrope** (variabel)

## Bewegung
`motion` aus `fx/core.js`: power3.out, 1.1 s, Stagger 0.04. Text aus Masken, Bilder per Vorhang, nie reine Fades.

## Szenen
| Sektion | Szene | Antrieb | Baustein | Fallback (low) |
|---|---|---|---|---|
| Preloader | Zähler 0–100, „EdoraDesign — Giresun" | Zeit | `runPreloader` | aus |
| Hero (hell) | Seiden-Shader in Puder/Elfenbein, Riesen-„Edora" (24vw) über bogenförmigem Produktfoto, Meta-Zeilen an den Kanten | Zeit + Maus + Scroll | `shader silk`, `revealText chars`, `parallax` | Standbild |
| Laufband | Kategorien, folgt Scrollrichtung | Scroll | `scrollMarquee` | statisch |
| Manifest | Satz färbt sich beim Lesen ein | Scroll | `scrubHighlight` | sofort lesbar |
| **Hikâye** (Bühne) | Tasche wird gefüllt, 5 Kapitelzeilen + Riesenzähler | Scroll | `image-sequence` gepinnt 450 vh | Standbild + Liste |
| Koleksiyon (dunkel) | 6 echte Produkte fahren horizontal durch, Vorhang-Reveal, Cursor „İncele" | Scroll | `horizontalScroll`, `revealImages`, `colorShift` | wischbar |
| Tasarla (hell) | Live-Vorschau auf echtem Produktfoto, Paletten als Riesenwörter | Klick | eigener Ebenen-Wechsel | gleich |
| Atölye (hell) | Schaufensterfoto öffnet sich als Kreis, Kategorien als Riesenliste, 81 / 5,0 | Scroll | `revealImages circle`, `countUp` | Bild |
| Finale (dunkel) | Blütenstaub → „Edora" → Ring, Magnet-Button WhatsApp | Scroll + Maus | `particle-morph`, `magnetic` | Text + Button |
| İletişim + Footer | Linien-Raster, Riesen-Wortmarke | – | `revealText` | – |

Ruhig: Manifest, Tasarla, İletişim. Laut: Hero, Hikâye, Koleksiyon, Finale.
