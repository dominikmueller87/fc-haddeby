const title = 'Verein'
const description = 'Geschichte, Werte, Chronik und Menschen hinter dem FC Haddeby 04.'

export const metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
  },
}

export default function VereinLayout({ children }) {
  return children
}
