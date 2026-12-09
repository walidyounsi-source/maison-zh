export const version = '2026-12-09.1';
export const brand = {
  name: 'Maison ZH', founder: 'Zahra', since: 2018,
  email: 'maisonzh.traiteur@gmail.com', phone: '06 21 28 31 01', tel: '+33621283101',
  instagram: 'https://www.instagram.com/traiteur_maisonzh/',
  logo: '/media/brand/maison-zh.webp', portrait: '/media/founder/zahra.webp',
};
export const inclusions = ['Cocktail de bienvenue · 7 mets par personne', 'Bar à mocktails', 'Entrée, plat et dessert', 'Boissons soft, eaux et pain', 'Décoration du buffet'];
export const extras = ['Service', 'Déplacement', 'Installation', 'Animations culinaires', 'Souris d’agneau', 'Kit vaisselle'];
export const kit = { cents: 150, status: 'pending', unit: null } as const;
const mains = ['Poulet aux olives', 'Tajine de veau aux pruneaux', 'Rôti de veau', 'Pastilla poulet et amandes', 'Pastilla aux fruits de mer', 'Souris d’agneau (supplément sur devis)'];
export const formulas = {
  'plat-central': {
    name: 'Plat central', cents: 4500, status: 'provisional', description: 'Des plats généreux à partager au centre de la table.',
    categories: {
      Entrées: ['Salade royale et briwates', 'Salade fraîcheur de légumes grillés', 'Pastilla individuelle au poulet ou aux fruits de mer'],
      Plats: [...mains.slice(0, 2), 'Épaule d’agneau', 'Gigot d’agneau', ...mains.slice(2)],
      Desserts: ['Plateau de fruits frais', 'Buffet de desserts', 'Plateau de fruits et mignardises', 'Plateau de fromages'],
    },
  },
  'a-l-assiette': {
    name: 'À l’assiette', cents: 5500, status: 'provisional', description: 'Un service à l’assiette pour rythmer votre réception.',
    categories: {
      Entrées: ['Trio de salades marocaines et briwates', 'Salade de burrata classique', 'Salade de burrata et légumes grillés', 'Pastilla au poulet ou aux fruits de mer', 'Tartare avocat, mangue et crevettes'],
      Plats: mains,
      Desserts: ['Fondant au chocolat', 'Pavlova aux fruits rouges', 'Pavlova aux fruits exotiques', 'Dessert signature', 'Plateau de fromages'],
    },
  },
} as const;
export type Formula = keyof typeof formulas;
export const sides = {
  Accompagnements: ['Gratin dauphinois', 'Pommes de terre grenaille', 'Écrasé de pommes de terre', 'Haricots verts', 'Carottes flambées', 'Fagot de légumes'],
  Sauces: ['Poivre', 'Forestière', 'Oignons caramélisés'],
  Animations: ['Brochette de poulet', 'Crevettes', 'Burger classique ou à la truffe', 'Burrata'],
};
export const eventTypes = {
  corporate: 'Événement professionnel', wedding: 'Mariage ou fiançailles', private: 'Autre réception privée', chef: 'Chef à domicile',
} as const;
export type EventType = keyof typeof eventTypes;
export const capacity: Record<EventType, { min?: number; max?: number }> = { corporate: { max: 500 }, wedding: { max: 300 }, private: {}, chef: { min: 10 } };
export function capacityMessage(event: EventType, guests: number) {
  const {min, max} = capacity[event];
  if (min !== undefined && guests < min) return `Chef à domicile à partir de ${min} convives. Contactez Maison ZH pour discuter de votre projet.`;
  if (max !== undefined && guests > max) return `Capacité annoncée de ${max} convives. Contactez Maison ZH pour étudier votre projet.`;
  return '';
}
export const estimateNotice = 'Estimation indicative et non contractuelle, sous réserve de validation des tarifs, des suppléments, des frais complémentaires et des caractéristiques de votre événement.';
export const booking = 'Un acompte sera nécessaire pour confirmer votre réservation, conformément aux modalités du contrat Maison ZH.';
export const availability = 'Disponibilité à confirmer par Maison ZH.';
export const halal = 'Une cuisine halal, pensée pour vos réceptions professionnelles et privées.';
export const euros = (cents: number) => new Intl.NumberFormat('fr-FR', {style:'currency', currency:'EUR', maximumFractionDigits: cents % 100 ? 2 : 0}).format(cents / 100);
export function estimate(event: EventType, formula: Formula, guests: number, hypothesis: boolean) {
  if (event === 'chef' || !hypothesis || !Number.isSafeInteger(guests) || guests < 1 || guests > 10000 || capacityMessage(event, guests)) return null;
  const unit = formulas[formula].cents;
  return { version, formula, unit, guests, cents: unit * guests, inclusions, extras, hypothesis: 'Compatibilité et facturation de tous les convives à confirmer.' };
}
