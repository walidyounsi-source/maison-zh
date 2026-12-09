import type { Metadata } from 'next';
import '@fontsource-variable/manrope';
import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import './style.css';
import { Header, Footer } from '../components/ui';
import { Concierge } from '../components/interactive';
export const metadata: Metadata = {
  title: {default:'Maison ZH — Traiteur événementiel à Paris', template:'%s | Maison ZH'},
  description:'Traiteur événementiel halal pour entreprises et particuliers à Paris et en Île-de-France. Maison ZH, fondée par Zahra en 2018.',
  robots: {index:false, follow:false},
};
export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="fr"><body><a className="skip" href="#contenu">Aller au contenu</a><Header/><main id="contenu">{children}</main><Footer/><Concierge/></body></html>;
}
