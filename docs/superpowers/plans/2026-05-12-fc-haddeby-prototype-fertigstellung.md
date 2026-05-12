# FC Haddeby Prototype Fertigstellung Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Finish the FC Haddeby 04 site as a polished premium prototype with realistic demo data, clean UI/UX, working footer/legal routes, route metadata, mobile checks, and green verification.

**Architecture:** Keep the existing Next.js App Router structure and global CSS design system. Make small focused changes in existing page files, add missing route files for legal and 404 pages, and keep shared content in `src/data/site.js`.

**Tech Stack:** Next.js 16.2.4 App Router, React 19.2.4, Tailwind CSS 4 via `globals.css`, Framer Motion, JavaScript modules.

---

## File Structure

- Modify: `src/app/components/Navigation.js` - remove the lint-triggering route-change effect and close the mobile menu through link clicks plus direct menu actions.
- Modify: `src/app/components/Footer.js` - replace `#` links with real `/impressum` and `/datenschutz` routes.
- Modify: `src/app/layout.js` - strengthen root metadata and metadata base for prototype sharing.
- Modify: `src/data/site.js` - make demo-data comments and public-facing details intentional, keep values consistent.
- Create: `src/app/not-found.js` - custom 404 page matching the content direction.
- Create: `src/app/impressum/page.js` - prototype imprint page.
- Create: `src/app/datenschutz/page.js` - prototype privacy page.
- Create: route `layout.js` files under `src/app/spieltag`, `src/app/mannschaften`, `src/app/foerderer`, `src/app/projekte`, `src/app/verein`, and `src/app/kontakt` for metadata because those page files are Client Components.
- Verify: browser at 375px, 768px, and desktop after starting `npm run dev`.

---

### Task 1: Fix Navigation Lint Failure

**Files:**
- Modify: `src/app/components/Navigation.js`

- [ ] **Step 1: Confirm the current failing lint rule**

Run:

```powershell
npm run lint
```

Expected: FAIL with `react-hooks/set-state-in-effect` at `src/app/components/Navigation.js:38`.

- [ ] **Step 2: Remove the synchronous pathname effect**

In `src/app/components/Navigation.js`, remove this effect:

```js
useEffect(() => {
  setMenuOpen(false)
}, [pathname])
```

Keep the existing `onClick={() => setMenuOpen(false)}` on mobile links. Desktop navigation does not need this state change.

- [ ] **Step 3: Ensure menu state remains usable**

Check that the hamburger button still toggles:

```js
onClick={() => setMenuOpen(!menuOpen)}
```

Check that mobile nav links still close the menu:

```js
onClick={() => setMenuOpen(false)}
```

- [ ] **Step 4: Run lint**

Run:

```powershell
npm run lint
```

Expected: PASS with no ESLint errors.

- [ ] **Step 5: Commit**

```powershell
git add src\app\components\Navigation.js
git commit -m "fix: resolve navigation lint error"
```

---

### Task 2: Add Footer Legal Routes

**Files:**
- Modify: `src/app/components/Footer.js`
- Create: `src/app/impressum/page.js`
- Create: `src/app/datenschutz/page.js`

- [ ] **Step 1: Update footer legal links**

In `src/app/components/Footer.js`, replace the two `href="#"` values:

```jsx
<Link href="/impressum" className="text-small text-text-subtle hover:text-gold transition-colors">
  Impressum
</Link>
```

```jsx
<Link href="/datenschutz" className="text-small text-text-subtle hover:text-gold transition-colors">
  Datenschutz
</Link>
```

- [ ] **Step 2: Create `src/app/impressum/page.js`**

Use this page shape:

```jsx
import { club } from '../../data/site'

export const metadata = {
  title: 'Impressum | FC Haddeby 04',
  description: 'Prototypisches Impressum fuer die Demo-Website des FC Haddeby 04.',
}

export default function ImpressumPage() {
  return (
    <main id="main">
      <section className="subhero section-pad-hero bg-navy border-t border-border">
        <div className="container-page">
          <p className="eyebrow">Impressum</p>
          <h1 className="hero-headline text-text mt-s3">Impressum.</h1>
          <p className="text-body text-text-muted mt-s4 max-w-narrow">
            Diese Seite enthaelt prototypische Angaben fuer die Demo-Version der Vereinswebsite.
          </p>
        </div>
      </section>

      <section className="section-pad bg-navy-deep border-t border-border">
        <div className="container-page grid grid-cols-1 gap-s4 lg:grid-cols-2">
          <article className="card">
            <p className="stat-label">Angaben gemaess Paragraph 5 TMG</p>
            <h2 className="heading-h3 text-text mt-s2">{club.name}</h2>
            <p className="text-body text-text-muted mt-s3">
              {club.address.street}<br />
              {club.address.zip} {club.address.city}
            </p>
          </article>

          <article className="card">
            <p className="stat-label">Kontakt</p>
            <p className="text-body text-text-muted mt-s3">
              Telefon: {club.phone}<br />
              E-Mail: {club.email}
            </p>
            <p className="text-small text-text-subtle mt-s4">
              Prototyp-Hinweis: Vor einem echten Livegang muessen diese Angaben juristisch geprueft und ersetzt werden.
            </p>
          </article>
        </div>
      </section>
    </main>
  )
}
```

- [ ] **Step 3: Create `src/app/datenschutz/page.js`**

Use this page shape:

```jsx
export const metadata = {
  title: 'Datenschutz | FC Haddeby 04',
  description: 'Prototypische Datenschutzhinweise fuer die Demo-Website des FC Haddeby 04.',
}

const sections = [
  {
    title: 'Prototyp-Hinweis',
    text: 'Diese Datenschutzhinweise sind Demo-Texte. Vor einem echten Livegang muessen sie rechtlich geprueft und an echte Dienste angepasst werden.',
  },
  {
    title: 'Kontaktformular',
    text: 'Das Formular simuliert den Versand nur im Browser. In diesem Prototyp werden keine Nachrichten an einen Server uebertragen.',
  },
  {
    title: 'Externe Links',
    text: 'Kartenlinks fuehren zu OpenStreetMap. Beim Oeffnen gelten die Datenschutzregeln des jeweiligen externen Dienstes.',
  },
]

export default function DatenschutzPage() {
  return (
    <main id="main">
      <section className="subhero section-pad-hero bg-navy border-t border-border">
        <div className="container-page">
          <p className="eyebrow">Datenschutz</p>
          <h1 className="hero-headline text-text mt-s3">Datenschutz.</h1>
          <p className="text-body text-text-muted mt-s4 max-w-narrow">
            Klar, knapp und fuer den Prototyp markiert. Die finale Version braucht echte Rechtspruefung.
          </p>
        </div>
      </section>

      <section className="section-pad bg-navy-deep border-t border-border">
        <div className="container-page grid grid-cols-1 gap-s4 lg:grid-cols-3">
          {sections.map((section) => (
            <article key={section.title} className="card">
              <h2 className="heading-h3 text-text">{section.title}</h2>
              <p className="text-body text-text-muted mt-s3">{section.text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
```

- [ ] **Step 4: Verify footer links**

Run:

```powershell
npm run build
```

Expected: PASS and routes include `/impressum` and `/datenschutz`.

- [ ] **Step 5: Commit**

```powershell
git add src\app\components\Footer.js src\app\impressum\page.js src\app\datenschutz\page.js
git commit -m "feat: add prototype legal pages"
```

---

### Task 3: Add Custom 404 Page

**Files:**
- Create: `src/app/not-found.js`

- [ ] **Step 1: Create the custom not-found page**

Add `src/app/not-found.js`:

```jsx
import Link from 'next/link'

const links = [
  { label: 'Spieltag', href: '/spieltag' },
  { label: 'Mannschaften', href: '/mannschaften' },
  { label: 'Verein', href: '/verein' },
  { label: 'Kontakt', href: '/kontakt' },
]

export default function NotFound() {
  return (
    <main id="main">
      <section className="subhero section-pad-hero bg-navy border-t border-border">
        <div className="container-page">
          <p className="eyebrow">404</p>
          <h1 className="hero-headline text-text mt-s3">Hier wachsen keine Wurzeln.</h1>
          <p className="text-body text-text-muted mt-s4 max-w-narrow">
            Diese Seite gibt es nicht mehr. Ein paar gute Wege gibt es trotzdem.
          </p>
          <div className="flex flex-col gap-s2 mt-s5 sm:flex-row">
            {links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={index === 0 ? 'btn-primary' : 'btn-secondary'}
              >
                {link.label}
                {index === 0 && <span className="btn-arrow" aria-hidden="true">-&gt;</span>}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
```

- [ ] **Step 2: Build**

Run:

```powershell
npm run build
```

Expected: PASS and route list includes `/_not-found`.

- [ ] **Step 3: Commit**

```powershell
git add src\app\not-found.js
git commit -m "feat: add branded not found page"
```

---

### Task 4: Improve Metadata

**Files:**
- Modify: `src/app/layout.js`
- Create: `src/app/spieltag/layout.js`, `src/app/mannschaften/layout.js`, `src/app/foerderer/layout.js`, `src/app/projekte/layout.js`, `src/app/verein/layout.js`, `src/app/kontakt/layout.js`

- [ ] **Step 1: Update root metadata**

In `src/app/layout.js`, replace `metadata` with:

```js
export const metadata = {
  metadataBase: new URL('https://fc-haddeby.example'),
  title: {
    default: 'FC Haddeby 04 | Fussball im Norden',
    template: '%s | FC Haddeby 04',
  },
  description:
    'Premium-Prototyp fuer den FC Haddeby 04: Spieltag, Mannschaften, Foerderer, Projekte, Verein und Kontakt.',
  openGraph: {
    title: 'FC Haddeby 04',
    description: 'Fussball im Norden. Verwurzelt in Haithabu.',
    siteName: 'FC Haddeby 04',
    locale: 'de_DE',
    type: 'website',
  },
}
```

- [ ] **Step 2: Add route layouts for metadata where pages are client components**

For `/spieltag`, create `src/app/spieltag/layout.js`:

```jsx
export const metadata = {
  title: 'Spieltag',
  description: 'Naechstes Heimspiel, Anfahrt, Ergebnisse, Spielplan und Tabelle des FC Haddeby 04.',
}

export default function SpieltagLayout({ children }) {
  return children
}
```

Repeat the same pattern:

`src/app/mannschaften/layout.js`

```jsx
export const metadata = {
  title: 'Mannschaften',
  description: 'Alle Demo-Mannschaften des FC Haddeby 04 mit Kader, Trainerteam und Probetraining.',
}

export default function MannschaftenLayout({ children }) {
  return children
}
```

`src/app/foerderer/layout.js`

```jsx
export const metadata = {
  title: 'Foerderer',
  description: 'Partner, Foerderer und Sponsoring-Wege fuer den FC Haddeby 04 Prototyp.',
}

export default function FoerdererLayout({ children }) {
  return children
}
```

`src/app/projekte/layout.js`

```jsx
export const metadata = {
  title: 'Projekte',
  description: 'Foerder-Projekte mit Fortschritt, Wirkung und abgeschlossenen Demo-Projekten.',
}

export default function ProjekteLayout({ children }) {
  return children
}
```

`src/app/verein/layout.js`

```jsx
export const metadata = {
  title: 'Verein',
  description: 'Geschichte, Werte, Chronik und Menschen hinter dem FC Haddeby 04.',
}

export default function VereinLayout({ children }) {
  return children
}
```

`src/app/kontakt/layout.js`

```jsx
export const metadata = {
  title: 'Kontakt',
  description: 'Kontakt, Anfahrt und Probetraining beim FC Haddeby 04.',
}

export default function KontaktLayout({ children }) {
  return children
}
```

- [ ] **Step 3: Build**

Run:

```powershell
npm run build
```

Expected: PASS with all static routes generated.

- [ ] **Step 4: Commit**

```powershell
git add src\app\layout.js src\app\spieltag\layout.js src\app\mannschaften\layout.js src\app\foerderer\layout.js src\app\projekte\layout.js src\app\verein\layout.js src\app\kontakt\layout.js
git commit -m "feat: improve prototype metadata"
```

---

### Task 5: Clean Prototype Data And Public Copy

**Files:**
- Modify: `src/data/site.js`

- [ ] **Step 1: Reframe data-file comments**

Replace the top comment in `src/data/site.js`:

```js
// Realistische Demo-Inhalte fuer den hochwertigen FC-Haddeby-Prototyp.
// Vor einem echten Livegang koennen Vereinsdaten hier zentral ersetzt werden.
```

- [ ] **Step 2: Replace dead social links**

Change social links from `#` to plausible prototype links:

```js
socials: [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'Facebook', href: 'https://www.facebook.com/' },
],
```

- [ ] **Step 3: Keep terminology consistent**

Search:

```powershell
rg -n "#|Musterstadt|Prototyp|Demo|placeholder|Lorem|Wall of Builders|Pulse of Haddeby" src
```

Expected:

- `Musterstadt` may remain as demo opponent.
- `Prototyp` may remain only on legal/privacy pages.
- No public links use `href="#"`.
- No banned English marketing phrases appear.

- [ ] **Step 4: Commit**

```powershell
git add src\data\site.js src\app
git commit -m "chore: polish prototype content"
```

---

### Task 6: Browser UX And Responsive Verification

**Files:**
- Modify after browser verification only when a listed expected result fails: `src/app/globals.css`, `src/app/*/page.js`, `src/app/components/*.js`

- [ ] **Step 1: Start the dev server**

Run:

```powershell
npm run dev
```

Expected: dev server starts at `http://localhost:3000` or next available port.

- [ ] **Step 2: Check core routes at desktop**

Open:

```text
http://localhost:3000/
http://localhost:3000/spieltag
http://localhost:3000/mannschaften
http://localhost:3000/foerderer
http://localhost:3000/projekte
http://localhost:3000/verein
http://localhost:3000/kontakt
http://localhost:3000/impressum
http://localhost:3000/datenschutz
```

Expected:

- Header does not overlap section content.
- One clear H1 per page.
- Buttons and links are visually distinguishable.
- Footer links work.

- [ ] **Step 3: Check mobile widths**

Check at 375px and 768px:

- Mobile menu opens and closes.
- No horizontal page scroll.
- Tables scroll only inside their table containers.
- Hero text does not clip.
- CTA buttons fit their containers.
- Contact form labels remain visible.

- [ ] **Step 4: Fix any visual issues with scoped CSS or markup**

Use existing tokens from `src/app/globals.css`. Do not introduce ad hoc hex colors. Prefer existing spacing utilities such as `s2`, `s3`, `s4`, `s5`, `s6`, `s7`, `s8`.

- [ ] **Step 5: Commit visual fixes**

```powershell
git add src\app
git commit -m "fix: polish responsive prototype UX"
```

---

### Task 7: Final Verification

**Files:**
- No planned edits unless verification fails.

- [ ] **Step 1: Run lint**

Run:

```powershell
npm run lint
```

Expected: PASS.

- [ ] **Step 2: Run production build**

Run:

```powershell
npm run build
```

Expected: PASS. Route list includes `/`, `/_not-found`, `/datenschutz`, `/foerderer`, `/impressum`, `/kontakt`, `/mannschaften`, `/projekte`, `/spieltag`, `/verein`.

- [ ] **Step 3: Check git status**

Run:

```powershell
git status --short
```

Expected: only intentional uncommitted files remain. Existing untracked `.agents/` may remain untouched.

- [ ] **Step 4: Final completion note**

Report:

- What changed.
- Verification commands and results.
- Any remaining prototype caveats, especially legal copy and demo data.
