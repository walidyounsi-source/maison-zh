import { matchKnowledge } from './knowledge';
import { availability, booking, brand, capacityMessage, estimate, euros, formulas, inclusions, kit, estimateNotice, type EventType } from './catalog';
export const faq = [
  {q:'Qui a créé Maison ZH ?', keys:/zahra|fondat|cré[ée]|2018|histoire|origine/, a:'Zahra a fondé Maison ZH en 2018 dans une cuisine aménagée dans le garage familial. Son père, restaurateur, est sa principale inspiration.'},
  {q:'Quels sont vos tarifs ?', keys:/tarif|prix|co[uû]t|combien|budget|estimation|45|55/, a:`Les cartes provisoires sont à ${euros(formulas['plat-central'].cents)} par personne pour le plat central et ${euros(formulas['a-l-assiette'].cents)} à l’assiette. La compatibilité et le tarif final restent à confirmer.`},
  {q:'Que comprennent les formules ?', keys:/compri|inclus|mets|mocktail|boisson|décor|cocktail de bienvenue/, a:inclusions.join(' · ') + '. La composition des sept mets et la carte des mocktails restent à confirmer.'},
  {q:'Le service et la vaisselle sont-ils compris ?', keys:/vaisselle|verrerie|installation|déplacement|serveur|personnel|service/, a:`Service, déplacement et installation sur devis. Kit vaisselle annoncé à ${euros(kit.cents)}. Unité, périmètre et conditions à confirmer.`},
  {q:'Votre cuisine est-elle halal ?', keys:/halal|certifi|alcool|justificatif/, a:'La cuisine de Maison ZH est halal. Contactez l’équipe pour les justificatifs fournisseurs, une éventuelle certification ou des exigences liées à l’alcool.'},
  {q:'Comment traiter une allergie ?', keys:/allerg|gluten|lactose|intolér|vég[éea]/, a:'Contactez l’équipe pour discuter des ingrédients et des risques de contamination croisée. Pour une allergie sévère, une vérification humaine est indispensable avant de choisir un menu.'},
  {q:'Accompagnez-vous les entreprises ?', keys:/entreprise|corporate|collaborateur|professionnel|séminaire/, a:'Maison ZH accompagne les événements professionnels jusqu’à 500 convives. Au-delà, contactez l’équipe pour étudier votre projet.'},
  {q:'Organisez-vous des mariages ?', keys:/mariage|fian[çc]|annivers|privé/, a:'Mariages, fiançailles et événements similaires jusqu’à 300 convives. Les capacités des autres réceptions privées sont à confirmer.'},
  {q:'Quel minimum pour un chef à domicile ?', keys:/chef|domicile|huit|minimum/, a:'Chef à domicile à partir de 10 convives et sur devis. L’équipe étudie les caractéristiques de votre réception.'},
  {q:'Proposez-vous une carte marocaine ?', keys:/maroc|pastilla|tajine|gastronom/, a:'Maison ZH propose une carte marocaine. La composition complète est à confirmer avec l’équipe.'},
  {q:'Comment confirmer une réservation ?', keys:/réserv|acompte|contrat|paiement|annul|rembours/, a:booking + ' Le montant et les modalités restent à préciser avec Maison ZH.'},
  {q:'Puis-je vérifier une date ?', keys:/date|disponib|samedi|demain|week-end|libre/, a:availability + ' Une demande ne bloque pas la date.'},
  {q:'Comment joindre Maison ZH ?', keys:/contact|téléphone|email|insta|bonjour|whatsapp/, a:`Vous pouvez appeler le ${brand.phone} ou écrire à ${brand.email}. Maison ZH intervient en Île-de-France et alentours.`},
];
function fold(text:string) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
}
const months=['janvier','fevrier','mars','avril','mai','juin','juillet','aout','septembre','octobre','novembre','decembre'];
const writtenDate=new RegExp(String.raw`\b(\d{1,2})(?:er)?\s+(${months.join('|')})\s+(20\d{2})\b`);
function extractDate(text:string) {
  const iso=text.match(/\b(20\d{2}-\d{2}-\d{2})\b/)?.[1];
  const numeric=text.match(/\b(\d{1,2})\/(\d{1,2})\/(20\d{2})\b/);
  const written=text.match(writtenDate);
  const parts=numeric?[numeric[3],numeric[2],numeric[1]]:written?[written[3],String(months.indexOf(written[2])+1),written[1]]:undefined;
  const value=iso||parts?.map(part=>part.padStart(2,'0')).join('-');
  if(!value) return undefined;
  const parsed=new Date(value+'T00:00:00Z');
  return Number.isFinite(parsed.getTime())&&parsed.toISOString().slice(0,10)===value?value:undefined;
}
export function eventContext(messages:string[]) {
  const sources=messages.slice(-4).reverse().map(fold);
  const eventFrom = (text:string):EventType|undefined => /mariage|fianc/.test(text)?'wedding':/domicile|chef/.test(text)?'chef':/profe?s?s?ionnel|corporat|entreprise|collaborateur|seminaire/.test(text)?'corporate':undefined;
  const event=sources.map(eventFrom).find(Boolean);
  const quantity=sources.map(text=>text.match(/\b([0-9]{1,5})\s*(?:convive|personne|collaborateur|invite)/)?.[1]).find(Boolean);
  const date=sources.map(extractDate).find(Boolean);
  return {event,quantity,date};
}
export function reply(question: string, context: string[] = []) {
  const relevant = faq.find(item => item.q === question);
  if (relevant) return relevant.a;
  const normalized = fold(question);
  const {event,quantity,date}=eventContext([...context,question]);
  if (/allerg|gluten|intoler|lactose/.test(normalized)) return faq[5].a;
  if (quantity && event) {
    const note = capacityMessage(event, Number(quantity));
    if (note) return note;
  }
  if (quantity && /tarif|prix|combien|estim|budget/.test(normalized)) {
    if (event === 'chef') return 'Chef à domicile sur devis, à partir de 10 convives.';
    const plate = estimate(event || 'private','a-l-assiette',Number(quantity),true);
    const central = estimate(event || 'private','plat-central',Number(quantity),true);
    if (plate && central) return `Pour ${quantity} convives, plat central ${euros(central.cents)} ou à l’assiette ${euros(plate.cents)}, sous réserve de compatibilité. ${estimateNotice}`;
  }
  if (/tva|\bttc\b|\bht\b/.test(normalized)) return 'Le régime de TVA reste à confirmer dans le devis Maison ZH.';
  if (/tarif.*enfant|enfant.*tarif/.test(normalized)) return 'Le tarif enfant reste à confirmer. Le simulateur indique son hypothèse de facturation.';
  if (date && /disponib|reserv|date/.test(normalized)) return `Pour le ${date.split('-').reverse().join('/')}, ${availability.toLowerCase()} Une demande ne bloque pas la date.`;
  const priority = [5,4,3,11,10,6,7,8,2,1,9,0,12];
  const specifics = matchKnowledge(question);
  if (specifics.length) return specifics.map(item=>item.answer).join(' ');
  const matches = priority.map(i => faq[i]).filter(item => item.keys.test(question.toLowerCase()) || new RegExp(fold(item.keys.source)).test(normalized));
  return (matches.slice(0,2).map(item=>item.a).join(' ') || undefined) ??
    'Pour cette question, l’équipe Maison ZH pourra vous renseigner. Vous pouvez aussi commencer une demande de devis.';
}
