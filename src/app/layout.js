import { Inter, Anton } from "next/font/google";
import "./globals.css";
import Footer from "./components/Footer";
import Navigation from "./components/Navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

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
};

export default function RootLayout({ children }) {
  return (
    <html lang="de" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${anton.variable} antialiased`}>
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
