const title = 'Spieltag'
const description =
  'Naechstes Heimspiel, Anfahrt, Ergebnisse, Spielplan und Tabelle des FC Haddeby 04.'

export const metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
  },
}

export default function SpieltagLayout({ children }) {
  return children
}
