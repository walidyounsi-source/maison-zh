'use client';
import { useEffect, useRef, useState } from 'react';
import { Heart, MessageCircle, X, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { availability, booking, capacityMessage, estimate, estimateNotice, euros, eventTypes, extras, formulas, inclusions, kit, sides, type EventType, type Formula } from '../lib/catalog';
import { eventContext, faq, reply } from '../lib/faq';
import { galleryPhotos, galleryVideo, media } from '../lib/content';
import { Picture } from './ui';

const storageKey = 'maison-zh-carnet';
type Favorite = { id:string; label:string; category:string; note?:string };
function useFavorites() {
  const [items,setItems] = useState<Favorite[]>([]);
  useEffect(()=>{
    function read() { try { setItems(JSON.parse(localStorage.getItem(storageKey) || '[]')); } catch { setItems([]); } }
    read();
    window.addEventListener('maison-favorites',read);
    window.addEventListener('storage',read);
    return ()=>{ window.removeEventListener('maison-favorites',read); window.removeEventListener('storage',read); };
  },[]);
  function save(next:Favorite[]) {
    localStorage.setItem(storageKey,JSON.stringify(next));
    window.dispatchEvent(new Event('maison-favorites'));
  }
  return {items,save};
}
export function FavoriteButton({id,label,category}:{id:string,label:string,category:string}) {
  const {items,save}=useFavorites();
  const active=items.some(item=>item.id===id);
  return <button type="button" className="icon-button" aria-label={(active?'Retirer ':'Enregistrer ')+label} aria-pressed={active} onClick={()=>save(active?items.filter(i=>i.id!==id):[...items,{id,label,category}])}><Heart size={20} fill={active?'currentColor':'none'}/></button>;
}
export function Gallery() {
  const [filter,setFilter]=useState('Tout');
  const dialog=useRef<HTMLDialogElement>(null);
  const [selected,setSelected]=useState<(typeof galleryPhotos)[number]>();
  const [note,setNote]=useState('');
  const {items,save}=useFavorites();

  function open(photo:(typeof galleryPhotos)[number]) {
    setSelected(photo);
    setNote(items.find(item=>item.id===photo.id)?.note??'');
    dialog.current?.showModal();
  }
  function saveInspiration() {
    if(!selected)return;
    const favorite={id:selected.id,label:selected.label,category:selected.category,note};
    save(items.some(item=>item.id===selected.id)
      ? items.map(item=>item.id===selected.id?favorite:item)
      : [...items,favorite]);
  }

  return <>
    <div className="tabs" aria-label="Filtrer la galerie">
      {['Tout','Entreprises','Réceptions','Gastronomie'].map(category=>(
        <button type="button" key={category} aria-pressed={category===filter} onClick={()=>setFilter(category)}>{category}</button>
      ))}
    </div>
    <div className="gallery">
      {galleryPhotos.filter(photo=>filter==='Tout'||photo.category===filter).map(photo=>(
        <article key={photo.id}>
          <div className="gallery-image-frame"><Picture id={photo.id}/><button type="button" className="gallery-image-button" aria-label={'Voir en détail · '+photo.label} onClick={()=>open(photo)}/></div>
          <div className="dish"><h2>{photo.label}</h2><FavoriteButton id={photo.id} label={photo.label} category={photo.category}/></div>
        </article>
      ))}
    </div>
    {(filter==='Tout'||filter==='Réceptions')&&<section className="gallery-film">
      <video controls playsInline preload="none" poster={galleryVideo.poster} aria-label={galleryVideo.title} aria-describedby="galerie-film-description" width={720} height={1280}>
        <source src={galleryVideo.src} type="video/mp4"/>
        <a href={galleryVideo.src}>Ouvrir la vidéo</a>
      </video>
      <div>
        <h2>{galleryVideo.title}</h2>
        <p id="galerie-film-description">{galleryVideo.description}</p>
      </div>
    </section>}
    <dialog ref={dialog} className="gallery-dialog" aria-label={selected?.label||'Détail d’une réalisation'}>
      {selected&&<>
        <button type="button" className="icon-button gallery-dialog-close" aria-label="Fermer la réalisation" onClick={()=>dialog.current?.close()}><X size={20}/></button>
        <Picture id={selected.id}/>
        <div className="gallery-dialog-copy">
          <p className="eyebrow">{selected.category}</p>
          <h2>{selected.label}</h2>
          <p>{selected.alt}.</p>
          <label>Ce qui vous inspire<textarea maxLength={300} value={note} onChange={event=>setNote(event.target.value)}/></label>
          <div className="actions">
            <button type="button" className="secondary" onClick={()=>{saveInspiration();dialog.current?.close();}}>Enregistrer dans mon carnet</button>
            <Link className="button" href="/contact?profil=particulier&carnet=1" onClick={()=>{saveInspiration();dialog.current?.close();}}>Créer une demande avec cette inspiration</Link>
          </div>
        </div>
      </>}
    </dialog>
  </>;
}
export function Notebook() {
  const {items,save}=useFavorites();
  const [filter,setFilter]=useState('Tout');
  return <><div className="tabs">{['Tout',...new Set(items.map(i=>i.category))].map(f=><button key={f} aria-pressed={f===filter} onClick={()=>setFilter(f)}>{f}</button>)}</div>{items.length===0?<p>Votre carnet est vide. Enregistrez une idée depuis <Link href="/realisations">la galerie</Link> ou <Link href="/la-carte">la carte</Link>.</p>:<><ul className="notebook">{items.filter(i=>filter==='Tout'||i.category===filter).map(i=><li key={i.id}><div className="dish"><strong>{i.label}</strong><FavoriteButton {...i}/></div>{media.some(m=>m.id===i.id)&&<Picture id={i.id}/>}<label>Votre note<textarea maxLength={300} value={i.note??''} onChange={e=>save(items.map(j=>j.id===i.id?{...j,note:e.target.value}:j))}/></label></li>)}</ul><Link className="button" href="/devis?carnet=1">Joindre le carnet au devis <ArrowUpRight size={17}/></Link></>}</>;
}
export function Menu({initial='plat-central'}:{initial?:Formula}) {
  const [formula,setFormula]=useState<Formula>(initial);
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('Tout');
  const f=formulas[formula];
  const groups=Object.entries({...f.categories,...sides}).map(([name,dishes])=>[name,dishes.filter(d=>d.toLocaleLowerCase('fr').includes(query.trim().toLocaleLowerCase('fr')))] as const).filter(([name,dishes])=>dishes.length&&(category==='Tout'||category===name));
  return <><div className="tabs">{Object.entries(formulas).map(([id,f])=><button key={id} type="button" aria-pressed={formula===id} onClick={()=>setFormula(id as Formula)}>{f.name}</button>)}</div><div className="menu-head"><h2>{f.name}</h2><p>{f.description}</p><p><strong>{euros(f.cents)}</strong> / personne · tarif provisoire</p></div><label className="search">Rechercher un plat<input type="search" value={query} onChange={e=>setQuery(e.target.value)}/></label><div className="tabs" aria-label="Catégories de la carte">{['Tout',...Object.keys({...f.categories,...sides})].map(name=><button type="button" key={name} aria-pressed={category===name} onClick={()=>setCategory(name)}>{name}</button>)}</div><details className="faq"><summary>Comparer les deux formules</summary><div className="duo">{Object.values(formulas).map(item=><div key={item.name}><h3>{item.name}</h3><p>{item.description}</p><p>{euros(item.cents)} / personne · tarif provisoire</p></div>)}</div></details><div className="menu-groups">{groups.map(([name,dishes])=><section key={name}><h3>{name}</h3>{dishes.map(d=><div className="dish" key={d}><span>{d}</span><FavoriteButton id={'plat:'+d} label={d} category={name}/></div>)}</section>)}</div>{groups.length===0&&<p role="status">Aucun plat trouvé.</p>}<Inclusions/><div className="actions no-print"><Link className="button" href={'/creer-mon-evenement?formule='+formula}>Composer mon menu <ArrowUpRight size={17}/></Link><Link className="secondary" href={'/estimation?formule='+formula}>Estimer ma réception</Link><button type="button" className="secondary" onClick={()=>window.print()}>Imprimer la carte</button></div></>;
}
function Inclusions() {
  return <div className="facts"><div><h3>Dans les formules événementielles</h3><ul>{inclusions.map(x=><li key={x}>{x}</li>)}</ul></div><div><h3>À confirmer sur devis</h3><ul>{extras.map(x=><li key={x}>{x}</li>)}</ul><p>Kit annoncé à {euros(kit.cents)}. Unité et périmètre à confirmer.</p></div></div>;
}
export function Estimator({initial='plat-central'}:{initial?:Formula}) {
  const [event,setEvent]=useState<EventType>('corporate');
  const [formula,setFormula]=useState<Formula>(initial);
  const [adults,setAdults]=useState('100');
  const [children,setChildren]=useState('0');
  const [kitTest,setKitTest]=useState(false);
  const guests=Number(adults)+Number(children);
  const valid=adults!==''&&Number.isInteger(Number(adults))&&Number(adults)>=1&&Number.isInteger(Number(children))&&Number(children)>=0;
  const result=valid?estimate(event,formula,guests,true):null;
  return <div className="estimate-grid"><form className="panel" onSubmit={e=>e.preventDefault()}><label>Type d’événement<select value={event} onChange={e=>setEvent(e.target.value as EventType)}>{Object.entries(eventTypes).map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label><label>Formule<select value={formula} disabled={event==='chef'} onChange={e=>setFormula(e.target.value as Formula)}>{Object.entries(formulas).map(([id,f])=><option key={id} value={id}>{f.name}</option>)}</select></label><div className="fields"><label>Adultes<input type="number" min="1" max="10000" value={adults} onChange={e=>setAdults(e.target.value)}/></label><label>Enfants<input type="number" min="0" max="10000" value={children} onChange={e=>setChildren(e.target.value)}/></label></div><label className="check"><input type="checkbox" checked={kitTest} onChange={e=>setKitTest(e.target.checked)}/> Simuler un kit vaisselle par convive</label></form><section className="panel result" aria-live="polite"><h2>Estimation de base</h2>{result?<><strong>{euros(result.cents)}</strong><p>{result.guests} convives × {euros(result.unit)}. {result.hypothesis}</p>{kitTest&&<p>Hypothèse kit vaisselle séparée · {euros(kit.cents*guests)}</p>}</>:<p>{capacityMessage(event,guests)||(event==='chef'?'Chef à domicile sur devis.':'Renseignez un nombre de convives valide.')}</p>}<p>{estimateNotice}</p><Link className="button" href={'/devis?event='+event+'&formule='+formula}>Demander un devis <ArrowUpRight size={17}/></Link></section><Inclusions/></div>;
}
const empty = {role:'',profile:'', event:'', date:'', alternate:'', flexible:false, hours:'', city:'', postal:'', venue:'', setting:'', multiDay:false, adults:'', children:'0', countType:'estimatif', format:'', logistics:'', formula:'', preferences:[] as string[], dietary:'', services:[] as string[], budget:'', budgetUnit:'', inspiration:'', firstName:'', lastName:'', email:'', phone:'', company:'', channel:'', message:'', marketing:false, privacy:false, website:''};
const labels=['Profil','Type d’événement','Date et lieu','Convives','Formule','Préférences gastronomiques','Inclusions','Contraintes alimentaires','Services complémentaires','Budget et inspiration','Coordonnées','Récapitulatif'];
export type Audience = 'particulier' | 'professionnel';

export function RequestForm({kind,initialEvent='',initialFormula='',initialAdults='',initialDate='',attach=false,audience}:{kind:'devis'|'reservation'|'detailed',initialEvent?:string,initialFormula?:string,initialAdults?:string,initialDate?:string,attach?:boolean,audience?:Audience}) {
  const detailed=kind==='detailed';
  const professional=audience==='professionnel';
  const [data,setData]=useState({
    ...empty,
    profile:professional||initialEvent==='corporate'?'Entreprise':audience==='particulier'?'Particulier':'',
    event:professional?'corporate':initialEvent,
    formula:initialFormula,
    adults:initialAdults,
    date:initialDate,
  });
  const [review,setReview]=useState(false);
  const [step,setStep]=useState(0);
  const [error,setError]=useState('');
  const [done,setDone]=useState('');
  const [busy,setBusy]=useState(false);
  const [share,setShare]=useState(attach);
  const [loaded,setLoaded]=useState(false);
  const {items}=useFavorites();
  const titleRef=useRef<HTMLHeadingElement>(null);
  useEffect(()=>{
    if (!detailed) return;
    try {
      const draft=JSON.parse(localStorage.getItem('maison-zh-draft')||'null');
      if(draft) setData(current=>({...current,...draft,...(initialEvent?{event:initialEvent,profile:current.profile}:{}),...(initialFormula?{formula:initialFormula}:{}),...(initialAdults?{adults:initialAdults}:{}),...(initialDate?{date:initialDate}:{})}));
    } catch {}
    setLoaded(true);
  },[detailed,initialEvent,initialFormula,initialAdults,initialDate]);
  useEffect(()=>{
    if(detailed&&loaded&&!done) {
      const {profile,event,date,alternate,flexible,adults,children,formula,preferences,services}=data;
      localStorage.setItem('maison-zh-draft',JSON.stringify({profile,event,date,alternate,flexible,adults,children,formula,preferences,services}));
    }
  },[data,detailed,done,loaded]);
  function update<K extends keyof typeof empty>(key:K,value:typeof empty[K]) {setData(d=>({...d,[key]:value}));}
  function input(key:keyof typeof empty,label:string,type='text',required=false) {
    return <label>{label}<input type={type} required={required} value={String(data[key])} onChange={e=>update(key,e.target.value)} min={type==='number'?(key==='adults'?1:0):undefined} max={type==='number'?10000:undefined} maxLength={200}/></label>;
  }
  function select(key:keyof typeof empty,label:string,options:Record<string,string>,required=false) {
    return <label>{label}<select required={required} value={String(data[key])} onChange={e=>{update(key,e.target.value);if(key==='event'&&e.target.value==='chef') update('formula','');}}><option value="">Sélectionner</option>{Object.entries(options).map(([id,text])=><option key={id} value={id}>{text}</option>)}</select></label>;
  }
  function check(key:'flexible'|'multiDay'|'marketing'|'privacy',label:string) {
    return <label className="check"><input type="checkbox" checked={data[key]} required={key==='privacy'} onChange={e=>update(key,e.target.checked)}/>{label}</label>;
  }
  const guests=Number(data.adults)+Number(data.children);
  const event=data.event as EventType;
  const formula=data.formula as Formula;
  const limit=Object.hasOwn(eventTypes,event) && guests>0 ? capacityMessage(event,guests) : '';
  const amount=Object.hasOwn(eventTypes,event) && Object.hasOwn(formulas,formula)?estimate(event,formula,guests,true):null;
  const availableEvents:Record<string,string> = audience==='particulier'
    ? {wedding:eventTypes.wedding,private:eventTypes.private,chef:eventTypes.chef}
    : data.profile==='Entreprise'||data.profile==='Agence événementielle'
      ? {corporate:eventTypes.corporate,private:eventTypes.private}
      : eventTypes;
  const corporate=data.event==='corporate';
  const menuChoices=Object.hasOwn(formulas,formula)?Object.values({...formulas[formula].categories,...sides}).flat():[];
  function checks(key:'preferences'|'services',choices:readonly string[]) {
    return <div className="choice-list">{choices.map(x=><label key={x} className="check"><input type="checkbox" checked={data[key].includes(x)} onChange={e=>update(key,e.target.checked?[...data[key],x]:data[key].filter(y=>y!==x))}/>{x}</label>)}</div>;
  }
  const groups=[
    select('profile','Votre profil',{'Entreprise':'Entreprise','Particulier':'Particulier','Agence événementielle':'Agence événementielle'},true),
    <div key="event">{!professional&&select('event','Type d’événement',availableEvents,true)}
      {audience==='particulier'&&data.event==='private'&&select('format','Format de réception',{anniversaire:'Anniversaire',famille:'Réception familiale',brunch:'Brunch',autre:'Autre réception'})}
      {corporate&&select('format','Format professionnel souhaité',{cocktail:'Cocktail',seminaire:'Séminaire ou conférence',lancement:'Lancement ou inauguration',buffet:'Buffet ou repas d’équipe',vip:'Réception VIP ou presse',brunch:'Petit-déjeuner ou brunch',agence:'Événement pour une agence',autre:'Autre format'})}</div>,
    <div key="date" className="fields">{input('date','Date souhaitée','date',kind==='reservation')}{input('alternate','Date alternative','date')}{input('city','Ville','text',true)}{input('postal','Code postal')}{(detailed||professional)&&input('hours','Horaires')}{(detailed||audience)&&input('venue','Lieu ou « à définir »')}{detailed&&select('setting','Cadre',{intérieur:'Intérieur',extérieur:'Extérieur',mixte:'Mixte'})}{(detailed||professional)&&check('multiDay','Plusieurs jours')}{check('flexible','Date flexible')}{corporate&&input('logistics','Besoins logistiques ou administratifs') }<p>{availability}</p></div>,
    <div key="guests" className="fields">{input('adults','Adultes','number',true)}{input('children','Enfants','number')}{detailed&&select('countType','Nombre de convives',{estimatif:'Estimatif',définitif:'Définitif'})}{limit&&<p role="status">{limit} <Link href="/contact">Contacter l’équipe</Link></p>}</div>,
    event==='chef'?<p key="chef">Chef à domicile sur devis.</p>:select('formula','Formule envisagée',{'plat-central':formulas['plat-central'].name,'a-l-assiette':formulas['a-l-assiette'].name,autre:'Autre format',conseil:'J’aimerais être conseillé'}),
    menuChoices.length?checks('preferences',menuChoices):<p key="prefs">Vous pourrez préciser vos préférences dans le commentaire ou choisir une formule.</p>,
    <Inclusions key="inclusions"/>,
    <label key="diet">Indiquez vos besoins alimentaires sans données nominatives<textarea maxLength={800} value={data.dietary} onChange={e=>update('dietary',e.target.value)}/></label>,
    checks('services',[...extras,'Verrerie','Nappage','Décoration supplémentaire',...(professional?['Facture','Bon de commande','Présentation personnalisée']:[])]),
    <div key="budget" className="fields">{input('budget','Budget en euros, facultatif','number')}{select('budgetUnit','Type de budget',{global:'Global',personne:'Par personne',indéfini:'Non défini'})}{input('inspiration','Ambiance ou lien d’inspiration')}{items.length>0&&<label className="check"><input type="checkbox" checked={share} onChange={e=>setShare(e.target.checked)}/> Joindre mon carnet ({items.length})</label>}</div>,
    <div key="contact" className="fields">{input('firstName','Prénom','text',true)}{input('lastName','Nom','text',true)}{input('email','E-mail','email',true)}{input('phone','Téléphone','tel')}{data.profile!=='Particulier'&&input('company','Société','text',professional)}{professional&&input('role','Fonction (facultatif)')}{select('channel','Contact préféré',{email:'E-mail',telephone:'Téléphone'})}<label>Commentaire<textarea maxLength={1000} value={data.message} onChange={e=>update('message',e.target.value)}/></label>{check('marketing','Je souhaite recevoir les actualités de Maison ZH (facultatif)')}</div>,
    <div key="review"><dl className="summary">{[
      ['Profil',data.profile],['Projet',[eventTypes[event],data.format].filter(Boolean).join(' · ')],['Logistique',data.logistics],['Date',[data.date,data.alternate,data.flexible?'Flexible':''].filter(Boolean).join(' · ')],
      ['Lieu',[data.city,data.postal,data.venue,data.setting,data.hours,data.multiDay?'Plusieurs jours':''].filter(Boolean).join(' · ')],['Convives',`${guests} dont ${data.children||0} enfants · ${data.countType}`],['Formule',formulas[formula]?.name||data.formula],['Préférences',data.preferences.join(', ')],['Contraintes',data.dietary],['Services',data.services.join(', ')],['Budget',[data.budget,data.budgetUnit].filter(Boolean).join(' · ')],['Inspirations',[data.inspiration,share?items.map(i=>i.label).join(', '):''].filter(Boolean).join(' · ')],['Coordonnées',[data.firstName,data.lastName,data.email,data.phone,data.company,data.role].filter(Boolean).join(' · ')],
    ].filter(([,value])=>value).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>{amount&&<Inclusions/>}<button type="button" className="secondary no-print" onClick={()=>window.print()}>Imprimer le récapitulatif</button></div>,
  ];
  async function submit(e:React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    if(detailed&&step<11){setStep(step+1);requestAnimationFrame(()=>titleRef.current?.focus());return;}
    if(audience&&!review){
      setReview(true);
      requestAnimationFrame(()=>titleRef.current?.focus());
      return;
    }
    setBusy(true);
    try {
      const response=await fetch('/api/demandes',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,kind,audience,adults:Number(data.adults),children:Number(data.children),notebook:share?items.slice(0,30):[]})});
      const result=await response.json();
      if(!response.ok) throw new Error(result.error||'Impossible d’enregistrer la demande.');
      setDone(result.reference);
      if(detailed) localStorage.removeItem('maison-zh-draft');
    } catch(err){setError(err instanceof Error?err.message:'Impossible d’enregistrer la demande.');}
    finally{setBusy(false);}
  }
  if(done)return <section className="panel" role="status"><h2>Demande enregistrée</h2><p>Référence <strong>{done}</strong></p><p>{availability} {booking}</p><p>Conservez cette référence pour vos échanges avec l’équipe Maison ZH.</p><Link href="/contact">Coordonnées de Maison ZH</Link></section>;
  return <form className="panel request" onSubmit={submit}>{detailed?<><p className="eyebrow">Étape {step+1} sur 12</p><progress value={step+1} max="12" aria-label="Progression"/><h2 ref={titleRef} tabIndex={-1}>{labels[step]}</h2>{groups[step]}</>:review?<><h2 ref={titleRef} tabIndex={-1}>Vérifiez votre demande</h2>{groups[11]}</>
    :<>{(audience?[1,2,3,4,8,9,10]:[0,1,2,3,4,9,10]).map(i=><div key={i}>{groups[i]}</div>)}</>}
    {(!detailed||step>=4)&&amount&&<p aria-live="polite"><strong>Estimation de base · {euros(amount.cents)}</strong><br/>{amount.hypothesis} {estimateNotice}</p>}
    {(detailed?step===11:!audience||review)&&<><p>{booking}</p>{check('privacy','J’ai lu les informations de confidentialité et demande à être recontacté au sujet de mon projet.')}<Link href="/politique-de-confidentialite">Politique de confidentialité</Link><label className="trap" aria-hidden="true">Site web<input tabIndex={-1} autoComplete="off" value={data.website} onChange={e=>update('website',e.target.value)}/></label></>}
    {error&&<p role="alert">{error}</p>}<div className="actions no-print">{detailed&&step>0&&<button type="button" className="secondary" onClick={()=>{setStep(step-1);requestAnimationFrame(()=>titleRef.current?.focus());}}>Retour</button>}{review&&<button type="button" className="secondary" onClick={()=>setReview(false)}>Modifier</button>}<button className="button" disabled={busy}>{busy?'Enregistrement…':detailed&&step<11?'Continuer':audience&&!review?'Vérifier ma demande':'Enregistrer ma demande'} <ArrowUpRight size={17}/></button></div></form>;
}
export function Concierge() {
  const dialog=useRef<HTMLDialogElement>(null);
  const [question,setQuestion]=useState('');
  const [log,setLog]=useState<{q:string,a:string}[]>([]);
  const {event,quantity,date}=eventContext(log.map(entry=>entry.q));
  const transfer=new URLSearchParams();
  if(event) transfer.set('event',event);
  if(quantity) transfer.set('convives',quantity);
  if(date) transfer.set('date',date);
  function ask(q:string) { if(q.trim()) {setLog(current=>[...current.slice(-6),{q,a:reply(q,current.map(entry=>entry.q))}]);setQuestion('');} }
  return <><button className="concierge-toggle" type="button" aria-label="Ouvrir la conciergerie Maison ZH" onClick={()=>dialog.current?.showModal()}><MessageCircle size={23}/></button><dialog ref={dialog} className="concierge" aria-labelledby="concierge-title"><div className="dish"><h2 id="concierge-title">Zahra · Conciergerie Maison ZH</h2><button className="icon-button" aria-label="Fermer" onClick={()=>dialog.current?.close()}><X size={20}/></button></div><p>Bienvenue chez Maison ZH. Je suis Zahra, l’assistante virtuelle de la Maison. Je peux vous renseigner sur nos menus, estimer votre réception ou vous accompagner dans la préparation de votre événement.</p><div className="tabs">{[faq[1],faq[4],faq[11]].map(item=><button type="button" key={item.q} onClick={()=>ask(item.q)}>{item.q}</button>)}</div><div role="log" aria-live="polite">{log.map((entry,i)=><div key={i}><strong>{entry.q}</strong><p>{entry.a}</p></div>)}</div><form onSubmit={e=>{e.preventDefault();ask(question);}}><label>Votre question<input maxLength={240} value={question} onChange={e=>setQuestion(e.target.value)} required/></label><button className="button">Poser la question</button></form><div className="tabs">{[['/la-carte','La carte'],['/estimation','Estimer'],['/creer-mon-evenement','Configurer'],['/devis','Devis'],['/contact','Contact humain']].map(([href,name])=><Link className="text-link" href={href} key={href} onClick={()=>dialog.current?.close()}>{name}</Link>)}{date&&<Link className="text-link" href={'/reservation?'+transfer} onClick={()=>dialog.current?.close()}>Préparer une demande pour cette date</Link>}{transfer.size>0&&<Link className="text-link" href={'/creer-mon-evenement?'+transfer} onClick={()=>dialog.current?.close()}>Reprendre les détails dans le configurateur</Link>}{log.length>0&&<button type="button" onClick={()=>{setLog([]);setQuestion('');}}>Réinitialiser</button>}</div></dialog></>;
}
