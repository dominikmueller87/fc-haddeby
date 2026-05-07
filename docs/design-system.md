# FC Haddeby 04 — Design System

> **Goldene Regel:** Jeder Wert in der Codebase kommt aus diesem Dokument.
> Keine freien Pixelwerte, keine Inline-Farben, keine Ad-hoc-Schriftgrößen.
> Wenn ein Wert hier nicht existiert, wird er hier ergänzt — nicht im Code improvisiert.

---

## 1. Designprinzipien

Diese fünf Sätze schlagen jede „kreative Idee" im Zweifel.

1. **Reduktion vor Reichtum.** Wenn ein Element gestrichen werden kann, ohne dass die Botschaft leidet, wird es gestrichen.
2. **Eine Stimme pro Section.** Jede Section hat genau eine Hauptbotschaft, einen Hauptakzent (Gold) und maximal einen primären CTA.
3. **Hierarchie durch Größe und Raum, nicht durch Farbe und Effekte.** Wichtig wird etwas durch Platz drumherum, nicht durch Schmuck.
4. **Ehrlichkeit vor Bombast.** Wir sind ein Dorfverein in Fahrdorf. Sprache und Visuals sind ehrlich, nicht Champions-League-Imitation.
5. **Konsistenz schlägt Kreativität.** Lieber zehnmal dieselbe gute Card als zehn unterschiedliche „besondere" Cards.

---

## 2. Farben

Farben werden ausschließlich über CSS-Variablen referenziert. Hex-Werte tauchen im Code **nur in dieser Datei und in `globals.css`** auf.

```css
:root {
  /* Marken-Farben */
  --color-navy:           #042755;  /* Haupt-Background */
  --color-navy-deep:      #021838;  /* tiefere Flächen, Footer, Modals */
  --color-navy-elevated:  #0A3268;  /* Card-Background, Hover-States */
  --color-gold:           #DD9F1E;  /* AKZENT — sparsam einsetzen */
  --color-gold-hover:     #E8AE36;  /* Hover-State für Gold-CTAs */

  /* Text */
  --color-text:           #FFFFFF;       /* Primärtext auf Navy */
  --color-text-muted:     #B8C4D6;       /* Sekundärtext, Subheadings */
  --color-text-subtle:    #6B7A92;       /* Labels, Eyebrows, Metadata */

  /* Linien & Trennungen */
  --color-border:         #1A3D6E;       /* dezente Trennlinien */
  --color-border-strong:  #2A5290;       /* stärkere Trennlinien */
}
```

**Einsatzregeln für Gold (`--color-gold`):**

- Pro Section maximal **eine** Verwendung als Fläche (z. B. ein primärer CTA-Button).
- Goldene Linien/Wellen im Hintergrund: maximal **ein** dekoratives Element pro Viewport-Höhe.
- Goldene Eyebrow-Labels (z. B. „COMMUNITY / FC HADDEBY 04") sind okay, aber nicht in jeder Section.
- **Verbot:** Gold + Gold + Gold übereinander (CTA + goldene Linie + goldene Headline-Unterstreichung gleichzeitig). Wähle eines.

**Background-Logik:**

- Body: `--color-navy`
- Cards / erhöhte Flächen: `--color-navy-elevated`
- Footer: `--color-navy-deep`
- **Verbot:** zusätzliche Hintergrundbilder oder Schiff-Logos hinter Sections. Das Wikingerschiff erscheint **ausschließlich im Hero**.

---

## 3. Typografie

### Schriftfamilien

```css
:root {
  --font-display:  'Anton', 'Bebas Neue', sans-serif;     /* nur für H1 + H2 */
  --font-body:     'Inter Tight', 'Inter', sans-serif;    /* alles andere */
  --font-mono:     'JetBrains Mono', monospace;           /* Stats-Zahlen, Countdown */
}
```

**Wenn andere Schriften bevorzugt:** Anton kann ersetzt werden durch eine charaktervolle Condensed-Display (z. B. Druk Wide Bold, Oswald), aber **nur eine** Display-Schrift in der gesamten Seite.

### Typo-Skala — exakt 6 Größen, mehr nicht

| Token       | Größe (Desktop) | Größe (Mobil) | Line-Height | Weight | Einsatz                                    |
|-------------|----------------|--------------|-------------|--------|---------------------------------------------|
| `--text-hero`     | 96px (6rem)    | 56px         | 0.95        | 700    | **Genau eine** H1 pro Seite (Hero-Headline) |
| `--text-h2`       | 48px (3rem)    | 36px         | 1.05        | 700    | Section-Überschriften                       |
| `--text-h3`       | 24px (1.5rem)  | 20px         | 1.2         | 600    | Card-Titel, Sub-Sections                    |
| `--text-body`     | 17px           | 16px         | 1.6         | 400    | Fließtext, Beschreibungen                   |
| `--text-small`    | 14px           | 14px         | 1.5         | 400    | Metadaten, Footer, sekundäre Infos          |
| `--text-eyebrow`  | 12px           | 12px         | 1.2         | 600    | Labels („COMMUNITY", „NÄCHSTES HEIMSPIEL")  |

### Typo-Regeln

- **H1 (`--text-hero`) erscheint exakt einmal pro Seite.** Keine zweite Hero-Headline weiter unten.
- **CAPS nur für `--text-eyebrow`.** H2 und H3 sind Mixed Case (z. B. „Unsere Mannschaften", **nicht** „UNSERE MANNSCHAFTEN").
- **Letter-Spacing:** Display-Schrift `letter-spacing: -0.02em`, Eyebrow `letter-spacing: 0.12em`, Body normal.
- **Verbot:** drei H2-Headlines untereinander in derselben Section. Wenn das passiert, fehlt eine Hierarchie-Ebene.
- **Englische Marketing-Begriffe vermeiden.** „Wall of Builders" → „Unsere Förderer". „Pulse of Haddeby" → „Aus dem Verein". Englisch nur, wo es wirklich sitzt (z. B. Eigennamen).

---

## 4. Spacing — die 8-Punkt-Skala

**Es gibt nur diese Werte. Alles andere ist verboten.**

```css
:root {
  --space-1:   8px;    /* Mikro-Abstand: Icon zu Text */
  --space-2:   16px;   /* Kompakte Innenabstände */
  --space-3:   24px;   /* Standard-Innenabstand in Cards */
  --space-4:   32px;   /* Abstand zwischen Card-Elementen */
  --space-5:   48px;   /* Abstand zwischen Sub-Blöcken einer Section */
  --space-6:   64px;   /* großer Abstand */
  --space-7:   96px;   /* Section-Padding (oben/unten) */
  --space-8:   128px;  /* Hero-Padding, große Section-Trenner */
}
```

### Spacing-Regeln

- **Section-Vertikal-Padding:** immer `var(--space-7)` oben und unten (Desktop), `var(--space-6)` mobil.
- **Section-Horizontal-Padding:** maximaler Inhaltscontainer 1280px breit, mit `var(--space-5)` seitlich.
- **Vertikaler Abstand zwischen Eyebrow → H2 → Subtext:** `var(--space-2)` und `var(--space-3)`.
- **Cards untereinander im Grid:** Gap `var(--space-4)`.
- **Verbot:** zwei aufeinanderfolgende Sections ohne Padding-Trennung.

---

## 5. Layout & Container

```css
:root {
  --container-max:   1280px;   /* Maximale Inhaltsbreite */
  --container-narrow: 720px;   /* für Fließtext-Sections (Vereinsgeschichte etc.) */
  --grid-gap:        var(--space-4);
}
```

### Section-Struktur (jede Section folgt diesem Muster)

```
<section>
  <container>           ← max-width 1280px, zentriert
    <eyebrow>           ← optional, --text-eyebrow
    <h2>                ← Section-Titel, --text-h2
    <intro>             ← optional, max 2 Zeilen, --text-body
    <content>           ← das eigentliche Section-Inhalt
  </container>
</section>
```

### Grid-Standards

- **Drei-Spalten-Grid:** für Werte, Säulen, Mitmachen-Pfade. Gleich große Spalten, gleiche Card-Höhe.
- **Zwei-Spalten-Grid:** Asymmetrie erlaubt (60/40 oder 50/50), aber nur wo es eine Logik gibt (Bild + Text).
- **Verbot:** „organische" Layouts mit überlappenden Cards in unterschiedlichen Größen ohne klares Raster.

---

## 6. Komponenten — der eine Card-Standard

Es gibt **einen** Card-Typ. Varianten entstehen durch Inhalt, nicht durch unterschiedliche Stylings.

```css
.card {
  background: var(--color-navy-elevated);
  border: 1px solid var(--color-border);
  border-radius: 4px;                    /* dezent, nicht verspielt */
  padding: var(--space-4);
  transition: border-color 200ms ease, transform 200ms ease;
}

.card:hover {
  border-color: var(--color-gold);
  transform: translateY(-2px);
}
```

**Verboten:**
- Cards mit Hintergrundbildern (Wikingerschiff im Card-Background).
- Cards mit unterschiedlichen Border-Radius-Werten auf derselben Seite.
- „Glassmorphism", Glow-Effekte, Neon-Borders.

---

## 7. Buttons

Genau **drei** Button-Varianten, mehr nicht.

### Primary (Gold) — pro Section maximal einer

```css
.btn-primary {
  background: var(--color-gold);
  color: var(--color-navy-deep);
  padding: var(--space-2) var(--space-4);
  font-family: var(--font-body);
  font-weight: 600;
  font-size: var(--text-small);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border: none;
  cursor: pointer;
  transition: background 150ms ease;
}
.btn-primary:hover { background: var(--color-gold-hover); }
```

### Secondary (Outline)

```css
.btn-secondary {
  background: transparent;
  color: var(--color-text);
  border: 1px solid var(--color-border-strong);
  /* sonst identisch zu primary */
}
.btn-secondary:hover { border-color: var(--color-gold); }
```

### Tertiary (Textlink)

```css
.btn-tertiary {
  background: none;
  border: none;
  color: var(--color-gold);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: var(--text-small);
  font-weight: 600;
}
.btn-tertiary::after { content: ' →'; }
```

**CTA-Regel pro Section:** maximal **ein** primärer + **ein** sekundärer/tertiärer Button. Drei gleich starke CTAs nebeneinander (wie aktuell im Hero) sind verboten.

---

## 8. Header / Navigation

```css
header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(4, 39, 85, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
  height: 72px;
}
```

**Wichtig:** Der Header hat einen **eigenen Hintergrund**. Sections beginnen darunter, nicht dahinter. Dadurch sind die Logo-Überlappungen, die aktuell auf jeder Section auftreten, technisch nicht mehr möglich.

- Logo links, max-height 40px.
- Nav-Items rechts, `--text-small`, uppercase, letter-spacing 0.1em.
- Aktiver Nav-Item: goldene Unterlinie, **2px**, sonst nichts.

---

## 9. Bewegung & Animation

- **Standard-Transition:** `200ms ease` für Hover-States.
- **Page-Load:** Fade-In für Hero (Opacity 0 → 1, 600ms), Stagger für H1-Subtitle-CTA (je 100ms Versatz). Mehr nicht.
- **Scroll-Animationen:** Subtile Fade-Ins beim Eintritt in Viewport, **maximal 200ms**, kein Slide-from-Side, kein Bounce, kein Parallax.
- **Verbot:** Countdown-Flip-Animationen, animierte goldene Wellen, schwebende Wikingerschiffe, Hintergrund-Particles.

---

## 10. Bilder & Medien

- **Wikingerschiff:** ausschließlich im Hero, einmal, als Hintergrund mit dunklem Overlay (`rgba(2, 24, 56, 0.6)`) für Lesbarkeit.
- **Spielerfotos:** einheitlich quadratisch oder 4:3, immer dieselbe Behandlung (S/W mit leichtem Goldstich oder durchgängig farbig — entscheide dich).
- **Vereinslogo:** existiert in der Nav. Es wird **nicht** zusätzlich als Wasserzeichen hinter Sections gelegt.
- **Verbot:** unterschiedliche Bildbehandlungen auf derselben Seite (manche S/W, manche farbig, manche mit Filter).

---

## 11. Verbotsliste — was sofort zu entfernen ist

Diese Elemente aus den aktuellen Screenshots verschwinden ersatzlos:

1. ❌ Großes Logo / Wikingerschiff als Wasserzeichen hinter „Unsere Mannschaften", „Förder-Projekte", „Vereinsgedächtnis"
2. ❌ Goldene Wellenlinien, die sich durch mehrere Sections schlängeln
3. ❌ Stats-Bar (04 / 1906 / 1) im Hero — gehört auf die Vereinsseite
4. ❌ Drei gleichgewichtete CTAs nebeneinander
5. ❌ Countdown auf vier Kacheln auf der Startseite — nur auf `/spieltag`
6. ❌ „Matchday-Modus aktiv"-Toggle auf der Startseite
7. ❌ Englische Marketing-Headlines („Pulse of Haddeby", „Wall of Builders")
8. ❌ Mehrere unterschiedliche Card-Designs auf derselben Seite
9. ❌ Eyebrow-Labels in jeder Section (sparsam einsetzen)
10. ❌ Section-Headlines mit Unterstrichen oder dekorativen Linien

---

## 12. Akzeptanzkriterien — wann ist eine Seite „fertig"?

Eine Seite ist erst dann released, wenn alle folgenden Aussagen wahr sind:

- [ ] Squint-Test: Mit halbgeschlossenen Augen sind klare horizontale Blöcke erkennbar, kein Mosaik.
- [ ] Es gibt **eine** H1 pro Seite.
- [ ] Goldfarbe wird in jedem Viewport-Ausschnitt maximal **dreimal** sichtbar.
- [ ] Header überlappt keine Section.
- [ ] Alle Cards in einer Section haben dieselbe Höhe und denselben Stil.
- [ ] Kein Pixelwert im Code, der nicht aus der Spacing-Skala stammt.
- [ ] Mobile-Ansicht ist getestet (375px und 768px Breakpoints).
