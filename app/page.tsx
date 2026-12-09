import { Hero, Button, Picture, FounderPortrait, TextLink, ContactBand } from '../components/ui';
import { euros, formulas, brand } from '../lib/catalog';
import { services } from '../lib/content';
export default function Home() {
  return <><Hero/>
    <section className="wrap section"><div className="section-heading"><div><p className="eyebrow"><span/> LES OCCASIONS DE SE RETROUVER</p><h2>Deux univers.<br/><em>Un même art de recevoir.</em></h2></div><p>Du cocktail d’entreprise à la table de mariage, Maison ZH compose des réceptions autour du goût et du plaisir de recevoir.</p></div>
    <div className="duo">{[services.entreprises,services['evenements-prives']].map((s,i)=><article key={s.label}><Picture id={i===0?'pieces-cocktail':s.image}/><div className="duo-copy"><h3>{s.label}</h3><p>{s.description}</p><TextLink href={i===0?'/entreprises':'/evenements-prives'}>Découvrir</TextLink></div></article>)}</div></section>
    <section className="story"><div className="wrap split"><FounderPortrait compact/><div><p className="eyebrow"><span/> LA MAISON · DEPUIS 2018</p><h2>Une histoire de transmission.</h2><p>Dans le restaurant familial, Zahra découvre le goût de recevoir. En 2018, elle fonde Maison ZH dans le garage aménagé de ses parents. De ses premières réceptions à la création d’une équipe, cette histoire s’écrit encore autour de la table.</p><TextLink href="/la-maison">Découvrir notre histoire</TextLink></div></div></section>
    <section className="wrap stats" aria-label="Maison ZH en chiffres">{[
      ['Depuis','2018','','L’histoire de Maison ZH'],
      ['Jusqu’à','500','convives','Événements professionnels'],
      ['Jusqu’à','300','convives','Mariages et fiançailles'],
      ['Dès','10','convives','Chef à domicile'],
    ].map(([prefix,number,unit,label])=><div key={number}><span className="stat-prefix">{prefix}</span><strong>{number}</strong>{unit&&<span className="stat-unit">{unit}</span>}<p>{label}</p></div>)}</section>
    <section className="wrap section"><div className="section-heading"><div><p className="eyebrow"><span/> LA CARTE</p><h2>À table, ensemble.</h2></div><p>Les tarifs et la composition des cartes sont provisoires.</p></div><div className="duo">{Object.entries(formulas).map(([id,f])=><article className="menu-card" key={id}><h3>{f.name}</h3><p>{f.description}</p><p><strong>{euros(f.cents)}</strong> / personne</p><TextLink href={'/la-carte/'+id}>Découvrir la formule</TextLink></article>)}</div></section>
    <section className="story"><div className="wrap section section-heading"><div><p className="eyebrow"><span/> INSPIRATIONS</p><h2>L’esprit Maison ZH.</h2></div><div><p>Explorez des idées de réception et retrouvez les réalisations de la Maison sur Instagram.</p><TextLink href="/realisations">Explorer la galerie</TextLink><br/><a href={brand.instagram}>Instagram ↗</a></div></div></section><ContactBand/></>;
}
