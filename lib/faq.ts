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
export function reply(question: string, context: string[] = []) {
  const relevant = faq.find(item => item.q === question);
  if (relevant) return relevant.a;
  const normalize = (text:string) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
  const normalized = normalize(question);
  const eventFrom = (text:string):EventType|undefined => /mariage|fianc/.test(text)?'wedding':/domicile|chef/.test(text)?'chef':/profe?s?s?ionnel|corporat|entreprise|collaborateur|seminaire/.test(text)?'corporate':undefined;
  const previous = normalize(context.slice(-3).join(' '));
  const event = eventFrom(normalized) || eventFrom(previous);
  const quantity = normalized.match(/\b([0-9]{1,5})\s*(?:convive|personne|collaborateur|invite)/)?.[1];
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
  const priority = [5,4,3,11,10,6,7,8,2,1,9,0,12];
  const matches = priority.map(i => faq[i]).filter(item => item.keys.test(question.toLowerCase()) || new RegExp(normalize(item.keys.source)).test(normalized));
  return (matches.slice(0,2).map(item=>item.a).join(' ') || undefined) ??
    'Pour cette question, l’équipe Maison ZH pourra vous renseigner. Vous pouvez aussi commencer une demande de devis.';
}
