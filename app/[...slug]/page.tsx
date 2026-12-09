import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { z } from 'zod';
import { Intro, Button, Picture, FounderPortrait, TextLink, ContactBand } from '../../components/ui';
import { Estimator, Gallery, Menu, Notebook, RequestForm } from '../../components/interactive';
import { brand, booking, availability, eventTypes, formulas, type Formula } from '../../lib/catalog';
import { services, story, timeline } from '../../lib/content';
import { faq } from '../../lib/faq';

const serviceActions = {
  entreprises:'Demander un devis professionnel',
  'evenements-prives':'Parlez-nous de votre événement',
  'prestations/mariages':'Imaginer notre réception',
  'prestations/chef-a-domicile':'Organiser mon dîner',
  'prestations/gastronomie-marocaine':'Découvrir les possibilités',
};

const titles:Record<string,string> = {
  'la-maison':'La Maison','prestations':'Nos prestations','la-carte':'La Carte','la-carte/plat-central':'Plat central','la-carte/a-l-assiette':'À l’assiette','collections':'Collections','realisations':'Réalisations & inspirations','mon-carnet':'Mon carnet Maison ZH','creer-mon-evenement':'Votre événement, sur mesure.','estimation':'Estimer ma réception','devis':'Demander un devis','reservation':'Demande de réservation','faq':'Questions fréquentes','contact':'Contacter Maison ZH','mentions-legales':'Mentions légales','politique-de-confidentialite':'Politique de confidentialité',
  ...Object.fromEntries(Object.entries(services).map(([id,s])=>[id,s.label])),
};
type Props = {params:Promise<{slug:string[]}>,searchParams:Promise<Record<string,string|string[]|undefined>>};
export async function generateMetadata({params}:Props):Promise<Metadata> {
  const name=(await params).slug.join('/');
  return {title:titles[name], description:services[name as keyof typeof services]?.description};
}
export default async function Page({params,searchParams}:Props) {
  const name=(await params).slug.join('/');
  if(!Object.hasOwn(titles,name)) notFound();
  const search=await searchParams;
  const event=typeof search.event==='string'&&Object.hasOwn(eventTypes,search.event)?search.event:'';
  const formula=typeof search.formule==='string'&&Object.hasOwn(formulas,search.formule)?search.formule as Formula:undefined;
  const initialAdults=typeof search.convives==='string'&&/^[1-9]\d{0,4}$/.test(search.convives)&&Number(search.convives)<=10000?search.convives:'';
  const parsedDate=z.iso.date().safeParse(search.date);
  const serviceKey=name as keyof typeof services;
  const service=services[serviceKey];
  const serviceContact=service ? '/contact?profil='+(service.event==='corporate'?'professionnel':'particulier')+'&event='+service.event : '';
  if(service)return <><Intro label={service.label} title={service.title}><p>{service.description}</p><Button href={serviceContact}>{serviceActions[serviceKey]}</Button></Intro><div className="wrap feature-picture"><Picture id={service.image}/></div><section className="wrap section split"><div><h2>À votre table.</h2><p>Nous étudions le format, la date et les besoins de service à partir de votre demande.</p></div><div><ul className="lined">{service.details.map(x=><li key={x}>{x}</li>)}</ul>{name==='evenements-prives'&&<TextLink href="/prestations/mariages">Mariages et fiançailles</TextLink>}<TextLink href="/la-carte">Explorer la carte</TextLink></div></section>{name==='entreprises'&&<section className="story"><div className="wrap section split"><div><h2>Un premier échange sur votre projet.</h2><p>Notre équipe et notre réseau événementiel étudient le format, la scénographie du buffet et la logistique selon votre lieu et vos horaires.</p><TextLink href="/creer-mon-evenement?event=corporate">Passer à la configuration détaillée</TextLink></div><RequestForm kind="devis" initialEvent="corporate" audience="professionnel"/></div></section>}<ContactBand/></>;
  if(name==='la-maison')return <><Intro label="ZAHRA · FONDATRICE DE MAISON ZH" title="Une histoire de transmission. Une signature personnelle."/><article className="wrap section split"><FounderPortrait/><div>{story.map(p=><p key={p}>{p}</p>)}<blockquote>Depuis 2018, une même passion : l’art de recevoir.</blockquote></div></article><section className="story"><div className="wrap section"><h2>De la transmission à la signature.</h2><ol className="house-timeline">{timeline.map((chapter,index)=><li key={chapter.period}><div className="timeline-marker" aria-hidden="true">{String(index+1).padStart(2,'0')}</div><article><p className="eyebrow">{chapter.period}</p><h3>{chapter.title}</h3><p>{chapter.description}</p>{index===3&&<Picture id="brunch"/>}</article></li>)}</ol></div></section><ContactBand/></>;
  if(name==='prestations')return <><Intro label="MAISON ZH" title="Nos prestations"><p>Des formats à composer ensemble, à Paris et en Île-de-France.</p></Intro><div className="wrap section duo">{Object.entries(services).map(([id,s])=><article key={id}><Picture id={s.image}/><div className="duo-copy"><h2>{s.label}</h2><p>{s.description}</p><TextLink href={'/'+id}>Découvrir la prestation</TextLink></div></article>)}</div></>;
  if(name.startsWith('la-carte'))return <><Intro label="GASTRONOMIE ÉVÉNEMENTIELLE" title={titles[name]}><p>Les cartes présentées sont provisoires.</p></Intro><div className="wrap feature-picture"><Picture id="table-sucree"/></div><section className="wrap section"><Menu initial={name==='la-carte/a-l-assiette'?'a-l-assiette':'plat-central'}/></section></>;
  if(name==='estimation')return <><Intro label="VOTRE RÉCEPTION" title={titles[name]}><p>Une simulation à partir des deux cartes provisoires. La formule et son tarif restent à confirmer pour votre événement.</p></Intro><section className="wrap section"><Estimator initial={formula}/></section></>;
  if(['devis','reservation','creer-mon-evenement'].includes(name))return <><Intro label="VOTRE RÉCEPTION" title={titles[name]}><p>{name==='reservation'?availability:'Quelques détails nous aident à comprendre votre projet.'}</p>{name==='creer-mon-evenement'?<TextLink href="/devis">Préférer une demande express</TextLink>:name==='devis'?<TextLink href="/creer-mon-evenement">Configurer mon événement en détail</TextLink>:null}</Intro><section className="wrap section form-wrap"><RequestForm kind={name==='creer-mon-evenement'?'detailed':name as 'devis'|'reservation'} initialEvent={event} initialFormula={formula} initialAdults={initialAdults} initialDate={parsedDate.data} attach={search.carnet==='1'}/></section></>;
  if(name==='realisations'||name==='collections')return <><Intro label="INSPIRATIONS MAISON ZH" title="Imaginez votre événement à travers nos réalisations."><p>Explorez les compositions, enregistrez vos inspirations et précisez vos envies dans votre carnet. Retrouvez aussi Maison ZH sur <a href={brand.instagram}>Instagram</a>.</p><div className="actions"><TextLink href="/mon-carnet">Ouvrir mon carnet</TextLink><Button href="/contact?profil=particulier&carnet=1">Créer mon ambiance</Button></div></Intro><section className="wrap section"><Gallery/></section></>;
  if(name==='mon-carnet')return <><Intro title={titles[name]}><p>Vos plats et vos inspirations, enregistrés sur cet appareil.</p></Intro><section className="wrap section"><Notebook/></section></>;
  if(name==='faq')return <><Intro title={titles[name]}/><section className="wrap section reading">{faq.map(item=><details className="faq" key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</section></>;
  if(name==='contact'){
    const audience=search.profil==='particulier'||search.profil==='professionnel'?search.profil:undefined;
    if(audience){
      const professional=audience==='professionnel';
      const selectedEvent=professional?'corporate':event==='corporate'?'':event;
      return <>
        <Intro label={professional?'ENTREPRISES':'ÉVÉNEMENTS PRIVÉS'} title={professional?'Donnons vie à votre événement professionnel.':'Imaginons votre réception.'}>
          <p>Décrivez votre projet. Vous pourrez vérifier votre demande avant de la transmettre à la Maison.</p>
          <TextLink href="/contact">Choisir un autre profil</TextLink>
        </Intro>
        <section className="wrap section form-wrap"><RequestForm key={audience+selectedEvent} kind="devis" audience={audience} initialEvent={selectedEvent} initialFormula={formula} initialAdults={initialAdults} initialDate={parsedDate.data} attach={search.carnet==='1'}/></section>
      </>;
    }
    return <>
      <Intro label="PARIS · ÎLE-DE-FRANCE" title="Parlons de votre événement."/>
      <section className="wrap section">
        <div className="duo">
          <article className="panel"><h2>Votre réception privée</h2><p>Mariage, repas en famille ou chef à domicile.</p><Button href="/contact?profil=particulier">Je suis un particulier</Button></article>
          <article className="panel"><h2>Votre événement professionnel</h2><p>Cocktail, séminaire, lancement ou repas d’équipe.</p><Button href="/contact?profil=professionnel">Je représente une entreprise</Button></article>
        </div>
        <div className="actions contact-direct"><a href={'tel:'+brand.tel}>{brand.phone}</a><a href={'mailto:'+brand.email}>{brand.email}</a><a href={brand.instagram}>Instagram</a></div>
      </section>
    </>;
  }
  return <><Intro title={titles[name]}><p>Document de travail à valider avant publication.</p></Intro><article className="wrap section reading">{name==='mentions-legales'?<><p>Maison ZH · Traiteur événementiel en Île-de-France.</p><p>À renseigner : raison sociale, SIRET, adresse professionnelle, responsable de publication, hébergeur et médiateur si applicable.</p></>:<><h2>Demandes et carnet</h2><p>Les coordonnées et détails transmis servent à traiter votre demande. Le carnet et le brouillon de configuration sont enregistrés dans le navigateur. Les demandes sont conservées dans une base privée. Le consentement marketing est facultatif.</p><h2>Exercer vos droits</h2><p>Pour une demande d’accès, de rectification ou de suppression, contactez <a href={'mailto:'+brand.email}>{brand.email}</a>. Le responsable, la durée de conservation et les modalités d’exercice restent à valider avant publication.</p></>}<Link href="/contact">Contacter Maison ZH</Link></article></>;
}
