# FC Haddeby 04 — Sitemap & Seitenstruktur

> **Kernregel:** Die Startseite zeigt **Auszüge** und führt zu Unterseiten.
> Die Startseite zeigt nicht alles auf einmal.
> Wer mehr wissen will, klickt sich tiefer.

---

## Routen-Übersicht

```
/                  Startseite (Türöffner)
/spieltag          Nächstes Spiel + Spielplan + Tabelle
/mannschaften      Übersicht aller 5 Teams (mit Tabs)
/foerderer         Partner & Förderer + „Förderer werden"
/projekte          Aktuelle Projekte mit Fortschritt
/verein            Geschichte, Werte, Chronik, Vereinsgremien
/kontakt           Kontakt, Anfahrt, Mitmachen, Probetraining
```

Sieben Seiten. Mehr nicht. Jede hat **eine klare Aufgabe**.

---

## 1. Startseite (`/`)

**Aufgabe:** Erste-Eindruck-Türöffner. In 10 Sekunden vermitteln: Wer wir sind, dass es heute/bald ein Spiel gibt, wie man Teil wird.

**Genau diese 5 Sections, in dieser Reihenfolge:**

### 1.1 Hero (eine Bildschirmhöhe)
- **Hintergrund:** Wikingerschiff mit Navy-Overlay (rgba(2,24,56,0.6))
- **Eyebrow:** „FC HADDEBY 04 · FAHRDORF"
- **H1:** „Fußball im Norden. Verwurzelt in Haithabu."
- **Subtext (max. 2 Zeilen):** „Ein Verein aus dem Norden. Ehrlich, nahbar und mit eigener Identität."
- **Genau ein primärer CTA:** „Verein kennenlernen" → `/verein`
- **Ein tertiärer Textlink:** „Nächster Spieltag →" → `/spieltag`
- **Was hier NICHT hingehört:** Stats-Bar, Logo (ist in der Nav), drei CTAs, Countdown

### 1.2 Nächstes Spiel (kompakt)
- **Eyebrow:** „NÄCHSTES HEIMSPIEL"
- **H2:** „24. Mai · gegen TSV Musterstadt"
- **Eine einzige Card** mit: Datum, Uhrzeit, Ort, Liga
- **Tertiärer Link:** „Zum Spieltag →" → `/spieltag`
- **Was hier NICHT hingehört:** Countdown, Wetter, Matchday-Toggle, Anfahrtskarten

### 1.3 Wer wir sind (drei Säulen)
- **Eyebrow:** „WOFÜR WIR STEHEN"
- **H2:** „Drei Werte. Eine Haltung."
- **Drei gleich große Cards** im Drei-Spalten-Grid:
  - **Verwurzelt** — kurzer Text (max. 25 Wörter)
  - **Ehrlich** — kurzer Text
  - **Zusammen** — kurzer Text
- **Tertiärer Link unten:** „Mehr über uns →" → `/verein`

### 1.4 Mitmachen (drei Pfade)
- **Eyebrow:** „TEIL VON HADDEBY"
- **H2:** „Drei Wege zu uns."
- **Drei gleich große Cards** im Drei-Spalten-Grid:
  - **Spieler werden** — „Probetraining unverbindlich, jederzeit." → `/kontakt#probetraining`
  - **Förderer werden** — „Partnerschaften ab 250 €/Saison." → `/foerderer`
  - **Spieltag besuchen** → `/spieltag`
- Genau **eine** dieser Cards bekommt einen Gold-Akzent (z. B. „Förderer werden" als primärer Conversion-Punkt). Die anderen zwei bleiben neutral.

### 1.5 Footer
- Adresse, Telefon, E-Mail, Trainingszeiten
- Vier Footer-Spalten, klar abgegrenzt mit Trennlinie nach oben (`--color-border`)
- Kein „Sprich mit uns. Persönlich."-Mega-Block — der gehört auf `/kontakt`

**Akzeptanzkriterium Startseite:** Squint-Test → fünf klare horizontale Blöcke. Kein einziges Element ragt in einen anderen Block hinein.

---

## 2. Spieltag (`/spieltag`)

**Aufgabe:** Alles, was mit dem aktuellen und kommenden Spielbetrieb zu tun hat. **Hier darf es filmisch werden** — der Nutzer will hier Stimmung.

### Sections:
1. **Hero:** Großes Match-Banner mit Gegner, Datum, Countdown (vier Kacheln okay), Anpfiff
2. **Spielort & Anfahrt:** Karte, Adresse, Wegbeschreibung, Wetter
3. **Matchday-Modus:** Live-Banner („Heute ist Spieltag"), nur am Spieltag aktiv
4. **Letzte Ergebnisse:** Kompakte Liste der letzten 5 Spiele mit Ergebnis
5. **Spielplan:** Tabelle mit kommenden Spielen
6. **Tabelle:** Liga-Tabelle (eingebettet oder verlinkt)

---

## 3. Mannschaften (`/mannschaften`)

**Aufgabe:** Alle 5 Teams mit Kadern und Trainerinnen/Trainern.

### Sections:
1. **Hero kompakt:** „Unsere Mannschaften" + Stats (32 Spieler / 5 Teams / 11 Trainer)
2. **Tab-Navigation:** 1. Herren | 2. Herren | A-Jugend | B-Jugend | Frauen
3. **Pro Tab:** Kader-Grid mit einheitlichen Spieler-Cards (gleiche Größe, gleiche Behandlung)
4. **Pro Tab:** Trainerteam (separater kleiner Block)
5. **CTA unten:** „Probetraining vereinbaren" → `/kontakt`

**Wichtig:** Keine riesige Captain-Card neben Mini-Player-Cards wie aktuell. **Alle Spieler-Cards gleich groß.** Wer mehr Details sehen will, klickt sich auf eine Spieler-Detailseite (Phase 2, optional).

---

## 4. Förderer (`/foerderer`)

**Aufgabe:** Partner zeigen + neue Förderer gewinnen.

### Sections:
1. **Hero kompakt:** „Unsere Förderer" + ein Satz, was Partnerschaft bedeutet
2. **Hauptpartner:** Eine große Card (Nordwerk)
3. **Premium-Partner:** Drei-Spalten-Grid mit einheitlichen Cards
4. **Engagement-Partner:** Drei-Spalten-Grid mit einheitlichen Cards
5. **„Förderer werden":** Conversion-Block mit drei Vorteilen + primärer CTA
6. **Kontakt:** Direkte Ansprache mit Verantwortlichem (Name, Foto, E-Mail)

---

## 5. Projekte (`/projekte`)

**Aufgabe:** Konkrete Projekte mit Spendenfortschritt zeigen.

### Sections:
1. **Hero kompakt:** „Förder-Projekte" + Übersichts-Stats (4 aktiv, 6 abgeschlossen, 15.920 € gesammelt)
2. **Aktive Projekte:** Zwei-Spalten-Grid mit Projekt-Cards (Titel, Beschreibung, Fortschrittsbalken, „Beitragen"-Button)
3. **Abgeschlossene Projekte:** Komprimierte Liste mit Endsumme und Datum
4. **Sponsoring anfragen:** Block mit primärem CTA

---

## 6. Verein (`/verein`)

**Aufgabe:** Identität, Geschichte, Werte. Wer mehr wissen will als die Startseite verrät.

### Sections:
1. **Hero kompakt:** „Unser Verein"
2. **Werte ausführlich:** Die drei Säulen mit längeren Texten und Beispielen
3. **Chronik / Zeitstrahl:** Interaktiver Zeitstrahl (1906 → heute), klickbare Jahre
4. **Vorstand & Gremien:** Foto-Grid mit Namen und Funktionen
5. **Stats:** 119 Jahre / 5 Mannschaften / 32 Spieler / 187 Förderer
6. **CTA:** „Sprich mit uns" → `/kontakt`

---

## 7. Kontakt (`/kontakt`)

**Aufgabe:** Eine Anlaufstelle für alle Anfragen.

### Sections:
1. **Hero kompakt:** „Sprich mit uns"
2. **Kontaktblöcke:** Adresse, Telefon, E-Mail, Trainingszeiten — als 2x2-Grid
3. **Kontaktformular:** mit Themen-Auswahl (Probetraining / Sponsoring / Allgemein)
4. **Anfahrt:** Karte + Wegbeschreibung
5. **Probetraining:** Spezial-Block (Anker `#probetraining`) mit den nächsten Trainings-Terminen

---

## Globale Elemente

### Header (auf allen Seiten identisch)
```
[Logo] [Spieltag] [Mannschaften] [Förderer] [Projekte] [Verein] [Kontakt]
```
- Sticky, mit Backdrop-Blur
- Aktive Seite goldene Unterlinie
- Mobile: Hamburger-Menü ab 768px

### Footer (auf allen Seiten identisch)
Vier Spalten:
1. **Verein:** Logo + ein Satz Mission
2. **Schnellzugriff:** Links zu Spieltag, Mannschaften, Förderer, Projekte
3. **Kontakt:** Adresse, Telefon, E-Mail
4. **Folge uns:** Social-Links (falls vorhanden)

Untere Zeile: Copyright + Impressum + Datenschutz

---

## Migration aus der aktuellen Single-Page-Struktur

Die aktuelle Seite ist **eine** lange Scroll-Seite. Das ist die Wurzel der Probleme. Migration:

| Aktuelle Section auf der Startseite | Neuer Ort |
|------------------------------------|-----------|
| Hero mit Wikingerschiff             | Bleibt auf `/`, aber stark reduziert |
| Spieltag mit Countdown + Wetter     | Verschiebt sich nach `/spieltag` |
| „Pulse of Haddeby" (6 Kacheln)      | Wird ersatzlos entfernt — Inhalte verteilen sich auf Unterseiten |
| Unsere Mannschaften + Captain-Card  | Komplett nach `/mannschaften` |
| Wall of Builders (Förderer)         | Komplett nach `/foerderer` |
| Förder-Projekte                     | Komplett nach `/projekte` |
| Vereinsgedächtnis + Chronik         | Komplett nach `/verein` |
| Sprich mit uns. Persönlich.         | Komplett nach `/kontakt` |

Auf der Startseite verbleibt: Hero · Nächstes Spiel · Drei Werte · Drei Mitmachen-Pfade · Footer.

**Das ist das gesamte Konzept in einem Satz:** Die Startseite ist ein Index, keine Enzyklopädie.

---

## Akzeptanzkriterien für die Sitemap-Umsetzung

- [ ] Es gibt 7 Routen, jede mit eigener URL
- [ ] Die Startseite hat exakt 5 Sections (Hero + 3 Content + Footer)
- [ ] Jede Unterseite hat eine klare, einzelne Hauptaufgabe
- [ ] Vom Header aus sind alle Hauptseiten in einem Klick erreichbar
- [ ] Der „Squint-Test" (siehe Design-System §12) wird auf jeder Seite bestanden
- [ ] Mobile Navigation funktioniert auf 375px-Viewport
