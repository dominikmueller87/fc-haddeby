const title = 'Mannschaften'
const description =
  'Alle Demo-Mannschaften des FC Haddeby 04 mit Kader, Trainerteam und Probetraining.'

export const metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
  },
}

export default function MannschaftenLayout({ children }) {
  return children
}
