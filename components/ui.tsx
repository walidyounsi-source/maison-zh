import Link from 'next/link';
import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, ArrowRight, Camera } from 'lucide-react';
import { brand } from '../lib/catalog';
import { media } from '../lib/content';

export const nav = [['La Maison','/la-maison'],['Entreprises','/entreprises'],['Événements privés','/evenements-prives'],['La Carte','/la-carte'],['Réalisations','/realisations']];
export function Wordmark() {
  return <Link href="/" className="wordmark" aria-label="Maison ZH, accueil">{brand.logo ? <Image src={brand.logo} width={175} height={57} alt="Maison ZH Traiteur"/> : <><span>MAISON <i>ZH</i></span><small>TRAITEUR</small></>}</Link>;
}
export function Header() {
  return <header className="header"><div className="header-inner"><Wordmark/><nav className="desktop-nav" aria-label="Navigation principale">{nav.map(([text,href])=><Link key={href} href={href}>{text}</Link>)}</nav><Link className="button header-cta" href="/devis">Demander un devis <ArrowUpRight size={15}/></Link><details className="mobile-nav"><summary>Menu</summary><nav aria-label="Navigation mobile">{[...nav,['Demander un devis','/devis']].map(([text,href])=><Link key={href} href={href}>{text}</Link>)}</nav></details></div></header>;
}
export function Footer() {
  return <footer><div className="wrap footer-grid"><div><Wordmark/><p>Traiteur événementiel<br/>Paris, Île-de-France et alentours</p></div><div><h2>Maison ZH</h2><Link href="/prestations">Prestations</Link><Link href="/prestations/chef-a-domicile">Chef à domicile</Link><Link href="/prestations/gastronomie-marocaine">Gastronomie marocaine</Link><Link href="/mon-carnet">Mon carnet</Link></div><div><h2>Votre événement</h2><Link href="/devis">Demander un devis</Link><Link href="/reservation">Demande de réservation</Link><Link href="/faq">Questions fréquentes</Link><Link href="/contact">Contact</Link></div><div><h2>Nous joindre</h2><a href={'mailto:'+brand.email}>{brand.email}</a><a href={'tel:'+brand.tel}>{brand.phone}</a><a href={brand.instagram}><Camera size={16}/> Instagram</a></div></div><div className="wrap footer-bottom"><span>© Maison ZH</span><Link href="/mentions-legales">Mentions légales</Link><Link href="/politique-de-confidentialite">Confidentialité</Link></div></footer>;
}
export function Button({href,children,variant=''}:{href:string,children:React.ReactNode,variant?:string}) {
  return <Link href={href} className={'button '+variant}>{children}<ArrowUpRight size={17} aria-hidden="true"/></Link>;
}
export function TextLink({href,children}:{href:string,children:React.ReactNode}) {
  return <Link className="text-link" href={href}>{children}<ArrowRight size={17} aria-hidden="true"/></Link>;
}
export function Picture({id,priority=false}:{id:string,priority?:boolean}) {
  const asset = media.find(item=>item.id===id) ?? media[0];
  return <figure className={'picture picture-'+asset.id}><Image src={'/media/'+asset.id+'.webp'} alt={asset.alt} fill sizes="(max-width: 760px) 100vw, 65vw" preload={priority}/><figcaption>{asset.caption}</figcaption></figure>;
}
export function FounderPortrait({compact=false}:{compact?:boolean}) {
  if (!brand.portrait) return <Picture id="moroccan"/>;
  return (
    <figure className={compact ? 'portrait portrait-compact' : 'portrait'}>
      <Image
        src={brand.portrait}
        alt="Zahra, fondatrice de Maison ZH, prend la parole lors d’une réception"
        fill
        sizes="(max-width: 640px) 95vw, (max-width: 1450px) 42vw, 630px"
      />
      <figcaption>Zahra, fondatrice de Maison ZH</figcaption>
    </figure>
  );
}
export function Hero() {
  return <section className="hero"><Picture id="hero" priority/><div className="wrap hero-inner"><p className="eyebrow"><span/> TRAITEUR ÉVÉNEMENTIEL · PARIS</p><h1>L’art de recevoir.<br/><em>La signature du goût.</em></h1><p className="hero-description">Traiteur événementiel pour entreprises et particuliers, à Paris, en Île-de-France et ses alentours.</p><div className="actions"><Button href="/creer-mon-evenement" variant="light">Imaginer mon événement</Button><Link href="/prestations" className="hero-link">Découvrir nos prestations <ArrowDownRight size={17}/></Link></div></div></section>;
}
export function Intro({label,title,children}:{label?:string,title:string,children?:React.ReactNode}) {
  return <header className="wrap page-intro">{label&&<p className="eyebrow"><span/>{label}</p>}<h1>{title}</h1>{children&&<div className="intro-content">{children}</div>}</header>;
}
export function ContactBand() {
  return <section className="contact-band"><div className="wrap"><h2>Parlons de votre réception.</h2><Button href="/devis" variant="light">Demander un devis</Button></div></section>;
}
