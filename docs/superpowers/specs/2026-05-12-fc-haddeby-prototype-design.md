# FC Haddeby Prototype Design

## Goal

Build FC Haddeby 04 as a high-quality prototype website with realistic demo data. The site should feel like a premium north German football club presence: serious enough for sponsors, warm enough for players and families, and lightly rooted in Haithabu/Wikinger identity without becoming theatrical.

## Positioning

The design direction is "Nordischer Premium-Verein mit Dorfwaerme." It combines a calm, sponsor-ready structure with local character and direct language. The site should communicate:

- FC Haddeby 04 is a real, grounded club.
- The club has clear values and a recognizable identity.
- Visitors quickly find the right path: Spieltag, Probetraining, Foerderer, Verein.
- Demo content is intentionally realistic, not filler.

The Wikinger influence stays subtle. It appears through Haithabu, Schlei, roots, the hero image, club language, and restrained visual details. It does not appear as rune wallpaper, excessive ornament, mascot-like illustrations, or fantasy styling.

## Audience And Primary Jobs

### Foerderer and sponsors

They need confidence, clarity, and a direct path to contact. Their journey is:

`/` -> `/foerderer` -> `/kontakt`

The site should show concrete impact, personal contact, and realistic partnership language.

### Players and parents

They need to understand whether the club feels welcoming and how to join. Their journey is:

`/` -> `/mannschaften` -> `/kontakt#probetraining`

The site should make teams, training times, and contact feel approachable.

### Fans and local visitors

They need match information quickly. Their journey is:

`/` -> `/spieltag`

The site should foreground next match details, location, fixtures, and results.

### Trust and identity visitors

They need substance. Their journey is:

`/` -> `/verein`

The site should show values, history, board, and local roots.

## Information Architecture

Keep the existing seven-route architecture:

- `/` Startseite
- `/spieltag`
- `/mannschaften`
- `/foerderer`
- `/projekte`
- `/verein`
- `/kontakt`

The start page remains an index, not an encyclopedia. Details belong on subpages. The header keeps all main routes reachable in one click.

## Start Page Design

The home page should keep four content sections plus the global footer:

1. Hero
2. Naechstes Heimspiel
3. Drei Werte
4. Drei Wege zu uns
5. Footer

The hero establishes identity. It should contain one primary CTA to `/verein` and one text link to `/spieltag`.

The next match section gives only compact match context. Countdown, weather, table, and full matchday atmosphere belong on `/spieltag`.

The values section should feel calm and trustworthy. Cards should have equal style and weight.

The pathway section is the main conversion block. "Foerderer werden" receives the strongest CTA treatment. "Spieler werden" and "Spieltag besuchen" remain secondary.

## Subpage Design

### Spieltag

This page may be more atmospheric than the others. It contains the countdown, match facts, route information, recent results, fixture table, and league table. Motion must stay restrained and respect reduced-motion preferences.

### Mannschaften

This page should be easy to scan. Tabs stay as the main interaction. Player cards remain equal in size and treatment. The conversion block points to probetraining.

### Foerderer

This is the most sponsor-oriented page. It should show hierarchy: main partner, premium partners, engagement partners, benefits, and personal contact. Language should avoid generic sponsorship packages and emphasize concrete impact.

### Projekte

This page should show where money and support go. Progress bars, project cards, and completed projects should feel factual and credible.

### Verein

This page carries identity and depth. Values, chronicle, board, and stats should feel substantial but not overloaded.

### Kontakt

This page should be the lowest-friction route to a real person. Form labels, topic selection, direct contact blocks, map link, and probetraining information must be accessible and mobile-friendly.

## UI System

Use the existing navy and gold design system:

- Navy is the dominant structure color.
- Gold is an accent for primary action and selected states.
- Cards use one shared visual language.
- Buttons use three variants: primary, secondary, tertiary.
- Tables, tabs, forms, stats, and badges should share spacing and typography rules.

Gold should not become decorative noise. In each viewport, gold should point to hierarchy, not fill the screen.

Typography should remain bold and condensed for page titles, with readable body text. H1 appears once per page.

## UX And Accessibility Requirements

- Every page has one H1.
- Header navigation is keyboard-accessible and does not obscure content.
- Mobile navigation works at 375px.
- Forms use visible labels, not placeholder-only labels.
- Focus states are visible.
- Touch targets are at least 44px where practical.
- Reduced-motion preferences are respected.
- Tables remain usable on mobile via horizontal containment.
- No page introduces accidental horizontal scrolling.
- Link and CTA hierarchy is visually clear.
- Meaningful images get useful alt text; decorative images use empty alt text.

## Prototype Data Policy

The prototype uses demo data, but that data should read as intentional and plausible. Remove comments or copy that frame demo data as unfinished if it appears in the public product. Internal comments may remain where useful.

Demo data should be consistent across pages:

- Match date, opponent, league, and venue align across home and Spieltag.
- Team counts match the Mannschaften page.
- Foerderer names and contact names feel locally plausible.
- Project sums and progress values feel credible.
- Contact details are clearly demo-style but not lorem ipsum.

## Required Completion Scope

The prototype is complete when these items are done:

- Fix the current lint failure in `src/app/components/Navigation.js`.
- Make `npm run lint` pass.
- Keep `npm run build` passing.
- Add legal/footer pages for Impressum and Datenschutz with clearly marked prototype copy.
- Add a custom 404 page matching the content direction.
- Improve route metadata for SEO and sharing.
- Review mobile layout at 375px, 768px, and desktop.
- Review interactive states: navigation, tabs, forms, links, buttons.
- Keep demo data coherent and intentionally written.

## Non-Goals

- Do not connect a real CMS.
- Do not add authentication.
- Do not add payments or real donation checkout.
- Do not replace demo data with final club data.
- Do not introduce a large component library unless the existing codebase demands it.
- Do not redesign the visual system away from navy/gold.
- Do not make the Wikinger theme dominant.

## Acceptance Criteria

- The site reads as a polished prototype, not a half-finished demo.
- All seven primary routes exist and are linked from the header.
- Footer links do not lead to `#`.
- Lint and production build pass.
- Mobile views have no major overlap, clipping, or horizontal page scroll.
- Primary conversion paths are obvious within 10 seconds.
- The start page remains concise.
- Sponsor, player, fan, and identity journeys each have a clear next step.
- The visual tone is premium, local, and lightly nordic.
