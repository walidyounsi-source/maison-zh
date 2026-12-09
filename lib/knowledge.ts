import { availability, booking, brand, capacity, euros, formulas, kit, sides } from './catalog';
type Entry = [topic:string, terms:string, answer:string, status?:'verified'|'provisional'|'pending'];
const pending = (detail:string) => detail + ' L’équipe Maison ZH pourra vous confirmer les modalités.';
const groups: Record<string, Entry[]> = {
  maison: [
    ['Fondatrice','qui a fonde|fondatrice|qui a cree','Zahra a fondé Maison ZH.','verified'],
    ['Année de création','depuis quand|annee de creation|2018','Maison ZH existe depuis 2018.','verified'],
    ['Inspiration paternelle','son pere|inspiration paternelle','Le père de Zahra, restaurateur, est sa principale inspiration.','verified'],
    ['Restaurant familial','restaurant familial|restaurant de son pere','La famille de Zahra gère un restaurant marocain.','verified'],
    ['Nom du restaurant','nom du restaurant',pending('Le nom du restaurant familial reste à confirmer.')],
    ['Garage familial','garage familial|garage de ses parents','Zahra a créé Maison ZH dans une cuisine aménagée dans le garage familial.','verified'],
    ['Réseaux sociaux','premieres publications|premieres creations','Zahra a présenté ses premières créations sur les réseaux sociaux.','verified'],
    ['Bouche-à-oreille','bouche a oreille','Le bouche-à-oreille a contribué aux premières réceptions de Maison ZH.','verified'],
    ['Brunch des influenceurs','brunch des influenceurs','Zahra a développé le concept du Brunch des influenceurs.','verified'],
    ['Équipe','votre equipe|equipe de zahra','Zahra s’est entourée d’une équipe pour accompagner le développement de Maison ZH.','verified'],
    ['Partenaires','vos partenaires|reseau de prestataires','Maison ZH s’appuie sur un réseau de partenaires événementiels.','verified'],
  ],
  tarifs: [
    ['Tarif plat central','tarif plat central|prix du plat central',`Le plat central figure à ${euros(formulas['plat-central'].cents)} par personne sur la carte provisoire.`,'provisional'],
    ['Tarif à l’assiette','tarif a l assiette|prix a l assiette',`La formule à l’assiette figure à ${euros(formulas['a-l-assiette'].cents)} par personne sur la carte provisoire.`,'provisional'],
    ['Facturation enfant','tarif enfant|prix enfant',pending('La facturation des enfants reste à confirmer.')],
    ['Régime de TVA','tva|hors taxe|toutes taxes',pending('Le régime fiscal applicable reste à confirmer.')],
    ['Validité du devis','validite du devis|duree du devis',pending('La durée de validité sera précisée dans votre devis.')],
    ['Adaptation du budget','adapter au budget|budget limite',pending('Indiquez votre budget pour que l’équipe puisse étudier les formats adaptés.')],
    ['Remise professionnelle','remise professionnelle|remise entreprise',pending('Les éventuelles remises professionnelles sont étudiées avec votre projet.')],
    ['Minimum de commande','minimum de commande',pending('Le minimum de commande dépend de la prestation et reste à confirmer.')],
    ['Devis express','devis express|demande rapide','La page Devis permet d’enregistrer une demande express.','verified'],
    ['Conditions du simulateur','estimation contractuelle|prix definitif','Le simulateur fournit une estimation indicative. Les tarifs et la compatibilité des formules restent à confirmer.','verified'],
  ],
  inclusions: [
    ['Cocktail de bienvenue','cocktail de bienvenue','Le cocktail de bienvenue est inclus dans les formules événementielles décrites.','verified'],
    ['Sept mets par personne','sept mets|7 mets','Le cocktail de bienvenue comprend sept mets par personne. Leur composition reste à confirmer.','verified'],
    ['Bar à mocktails','bar a mocktails','Le bar à mocktails est inclus dans les formules événementielles décrites.','verified'],
    ['Carte des mocktails','carte des mocktails|quels mocktails',pending('La sélection des mocktails reste à confirmer.')],
    ['Entrée incluse','entree incluse','Une entrée est incluse dans les formules événementielles décrites.','verified'],
    ['Dessert inclus','dessert inclus','Un dessert est inclus dans les formules événementielles décrites.','verified'],
    ['Boissons soft','boissons soft|sodas','Les boissons soft sont incluses dans les formules événementielles décrites.','verified'],
    ['Eaux','eaux incluses|eau comprise','Les eaux sont incluses dans les formules événementielles décrites.','verified'],
    ['Pain','pain inclus|pain compris','Le pain est inclus dans les formules événementielles décrites.','verified'],
    ['Décoration du buffet','decoration du buffet','La décoration du buffet est incluse dans les formules événementielles décrites.','verified'],
    ['Kit vaisselle','kit vaisselle',pending(`Le kit est annoncé à ${euros(kit.cents)}. L’unité, le périmètre et le caractère obligatoire restent à confirmer.`)],
    ['Personnel de service','serveurs inclus|personnel de service','Le personnel de service est sur devis.','verified'],
    ['Installation','installation incluse|cout de l installation','L’installation est sur devis.','verified'],
    ['Déplacement','deplacement compris|frais de deplacement','Le déplacement est sur devis.','verified'],
    ['Animation culinaire','tarif animation|animation incluse','Les animations culinaires sont sur devis.','verified'],
  ],
  carte: [
    ['Choix multiples','choix multiples|combien de choix',pending('Le nombre de choix autorisé par catégorie reste à préciser.')],
    ['Dégustation','degustation prealable|degustation avant',pending('Les possibilités de dégustation dépendent du projet.')],
    ['Menu personnalisé','menu personnalise|personnaliser le menu',pending('Décrivez vos préférences pour étudier un menu adapté.')],
    ['Buffet chaud','buffet chaud',pending('Un format de buffet chaud peut être étudié selon le lieu et la logistique.')],
    ['Buffet froid','buffet froid',pending('Un format de buffet froid peut être étudié selon votre réception.')],
    ['Ftour','ftour|iftar',pending('Précisez la date, le lieu et le nombre de convives pour étudier une demande de ftour.')],
    ['Carte marocaine','carte marocaine','Maison ZH dispose d’une carte marocaine. Demandez sa composition à l’équipe.','verified'],
    ['Supplément agneau','supplement souris|prix souris',pending('La souris d’agneau est signalée comme supplément sur les cartes provisoires.')],
  ],
  alimentation: [
    ['Justificatifs halal','certification halal|justificatif halal','La cuisine de Maison ZH est halal. Contactez l’équipe pour une éventuelle certification ou des justificatifs fournisseurs.','verified'],
    ['Alcool dans les sauces','alcool dans|sauce sans alcool',pending('L’équipe doit vérifier les ingrédients des sauces selon le menu.')],
    ['Option végétarienne','vegetarien|vegetarienne',pending('Indiquez combien de menus végétariens sont souhaités.')],
    ['Option végane','vegane|vegan|vegetalien',pending('Indiquez vos besoins en menus véganes pour étudier la faisabilité.')],
    ['Sans gluten','sans gluten|celiaque',pending('Demandez une vérification des ingrédients et des risques de contamination croisée.')],
    ['Sans lactose','sans lactose|intolerance au lait',pending('Précisez la contrainte pour vérifier les ingrédients selon le menu.')],
    ['Arachides','arachide|cacahuete',pending('Une vérification humaine des ingrédients et des risques de contamination croisée est indispensable en cas d’allergie.')],
    ['Fruits à coque','fruit a coque|allergie aux noix',pending('Demandez une vérification des fruits à coque et des risques de contamination croisée.')],
    ['Contamination croisée','contamination croisee|allergie severe','Pour une allergie sévère, demandez une vérification humaine avant de choisir le menu.','verified'],
  ],
  corporate: [
    ['Capacité professionnelle','capacite professionnelle|capacite entreprise',`Maison ZH accompagne les événements professionnels jusqu’à ${capacity.corporate.max} convives.`,'verified'],
    ['Cocktail professionnel','cocktail professionnel|cocktail entreprise',pending('Décrivez le format, la durée et les convives de votre cocktail.')],
    ['Séminaire','seminaire',pending('Indiquez le programme du séminaire et les temps de restauration souhaités.')],
    ['Conférence','conference',pending('Précisez les créneaux, pauses et accès pour votre conférence.')],
    ['Inauguration','inauguration',pending('Décrivez le lieu et le déroulé de votre inauguration.')],
    ['Lancement de produit','lancement de produit',pending('Indiquez le déroulé du lancement et la scénographie souhaitée.')],
    ['Événement presse','evenement presse|journee presse',pending('Précisez les horaires et le format souhaité pour vos invités presse.')],
    ['Réception VIP','reception vip',pending('Décrivez le format, le lieu et les attentes de service pour votre réception VIP.')],
    ['Showroom','showroom',pending('Précisez les contraintes d’accès et le déroulé au showroom.')],
    ['Petit-déjeuner professionnel','petit dejeuner',pending('Précisez l’heure et le nombre de participants pour le petit-déjeuner.')],
    ['Repas d’équipe','repas d equipe',pending('Indiquez le nombre de collègues et le lieu pour étudier le repas.')],
    ['Plateaux repas','plateaux repas|plateau repas',pending('Les options de plateaux repas dépendent de la demande et du lieu.')],
    ['Pauses gourmandes','pause gourmande|pause cafe',pending('Indiquez les créneaux prévus pour les pauses gourmandes.')],
    ['Événement sur plusieurs jours','plusieurs jours|multi jours',pending('Indiquez toutes les dates et les formats souhaités par journée.')],
    ['Prestations récurrentes','prestation recurrente|chaque semaine',pending('Indiquez la fréquence, les lieux et le volume par prestation.')],
    ['Agence événementielle','agence evenementielle|je suis une agence',pending('Le formulaire accepte les demandes d’agence. Précisez votre rôle et les besoins du client.')],
    ['Bon de commande','bon de commande',pending('Signalez votre procédure de bon de commande dans le devis.')],
    ['Facturation entreprise','facturation entreprise|facture pro',pending('Indiquez vos exigences de facturation avec votre demande.')],
    ['Couleurs de l’entreprise','charte graphique|couleurs de l entreprise',pending('Indiquez votre charte et les éléments que vous souhaitez personnaliser.')],
  ],
  prive: [
    ['Capacité mariage','capacite mariage|capacite des mariages',`Mariages, fiançailles et événements similaires jusqu’à ${capacity.wedding.max} convives.`,'verified'],
    ['Anniversaire','anniversaire',pending('Décrivez le format, la date et les invités de votre anniversaire.')],
    ['Henné','henne',pending('Indiquez le déroulé et le nombre de convives pour votre réception de henné.')],
    ['Baptême','bapteme',pending('Précisez le lieu et le repas souhaité pour le baptême.')],
    ['Baby shower','baby shower',pending('Décrivez l’ambiance et le format souhaités pour la baby shower.')],
    ['Dîner familial','diner familial|reception familiale',pending('Précisez le nombre de convives et le format de votre réception familiale.')],
    ['Château','chateau',pending('Indiquez les contraintes du château, notamment les accès et les espaces techniques.')],
    ['Extérieur','en exterieur|plein air',pending('Décrivez l’accès, les installations et la solution prévue en cas de mauvais temps.')],
    ['Lendemain de mariage','lendemain de mariage',pending('Précisez les invités, le lieu et l’heure du lendemain de mariage.')],
    ['Gâteau externe','gateau externe|apporter un gateau',pending('Les conditions concernant un gâteau externe sont à préciser pour votre réception.')],
    ['Lieu sans cuisine','lieu sans cuisine|pas de cuisine',pending('Décrivez les espaces et équipements disponibles sur le lieu.')],
  ],
  chef: [
    ['Minimum à domicile','minimum chef|combien pour un chef',`Chef à domicile à partir de ${capacity.chef.min} convives et sur devis.`,'verified'],
    ['Maximum à domicile','maximum chef|capacite chef',pending('La capacité maximale à domicile dépend du lieu et du projet.')],
    ['Préparation sur place','preparation sur place|cuisiner sur place',pending('Précisez les équipements et l’organisation souhaitée pour la préparation.')],
    ['Équipement cuisine','cuisine equipee|materiel de cuisine',pending('Décrivez le matériel disponible pour que l’équipe puisse étudier le service.')],
    ['Durée du chef','duree du chef|combien de temps le chef',pending('La durée dépend du menu et du déroulé du repas.')],
    ['Nettoyage à domicile','nettoyage apres|nettoyage cuisine',pending('Les modalités de remise en état doivent être précisées dans le devis.')],
    ['Dîner surprise','diner surprise',pending('Précisez l’heure et les contraintes de discrétion pour le dîner surprise.')],
  ],
  logistique: [
    ['Zone francilienne','zone d intervention|ile de france','Maison ZH intervient en Île-de-France et alentours.','verified'],
    ['Autres régions','autre region|hors ile de france',pending('Précisez la commune pour que le déplacement puisse être étudié.')],
    ['Livraison','livraison seule|livrez vous',pending('Les modalités de livraison dépendent du lieu et de la prestation.')],
    ['Retrait','retrait sur place|a emporter',pending('La possibilité de retrait doit être étudiée avec le projet.')],
    ['Accès véhicule','acces vehicule|stationnement',pending('Signalez les possibilités de stationnement et de déchargement.')],
    ['Point d’eau','point d eau',pending('Indiquez si le lieu dispose d’un point d’eau utilisable.')],
    ['Électricité','electricite sur place|prise electrique',pending('Précisez la disponibilité des prises et les restrictions du lieu.')],
    ['Météo','en cas de pluie|meteo',pending('Communiquez votre solution de repli avant de confirmer l’organisation.')],
    ['Horaires d’installation','heure d installation|horaires d installation',pending('Les horaires s’étudient selon les accès et le début de la réception.')],
  ],
  reservation: [
    ['Disponibilité','vous etes disponibles|verifier une date',availability,'verified'],
    ['Demande urgente','urgence|derniere minute',pending('Pour une urgence, contactez l’équipe par téléphone avec la date et la ville.')],
    ['Délai de réservation','delai de reservation|combien de temps avant',pending('Le délai dépend de la date, du lieu et de la prestation.')],
    ['Jours fériés','jour ferie|jours feries',availability,'verified'],
    ['Dimanche','dimanche',availability,'verified'],
    ['Date flexible','date flexible|date alternative','La demande de réservation permet d’indiquer une date alternative.','verified'],
    ['Blocage d’une date','bloquer la date|bloque la date','Une demande enregistrée ne bloque pas la date. La disponibilité reste à confirmer.','verified'],
    ['Contrat','contrat definitif|signature du contrat','Les modalités de réservation sont définies dans le contrat Maison ZH.','verified'],
    ['Acompte obligatoire','acompte obligatoire|faut il un acompte',booking,'verified'],
    ['Montant de l’acompte','pourcentage de l acompte|montant de l acompte',pending('Le montant de l’acompte reste à confirmer dans le contrat.')],
    ['Modification des convives','modifier le nombre|changement de convives',pending('Indiquez la référence de la demande et le nouvel effectif.')],
    ['Report','reporter|changer de date',pending('Indiquez votre référence et les dates souhaitées pour étudier un report.')],
    ['Annulation','annulation|annuler ma',pending('Les conditions d’annulation restent à préciser dans le contrat.')],
  ],
  services: [
    ['Maître d’hôtel','maitre d hotel',pending('La présence d’un maître d’hôtel se définit avec les besoins de service sur devis.')],
    ['Tables','louez des tables|location de tables',pending('La fourniture de tables dépend du lieu et des services retenus.')],
    ['Chaises','location de chaises|fournissez les chaises',pending('Précisez le nombre et le type de chaises souhaités.')],
    ['Verrerie','verrerie',pending('Les besoins en verrerie peuvent être indiqués dans la demande.')],
    ['Nappage','nappage|nappes',pending('Le nappage se précise selon les tables et la scénographie.')],
    ['Fleurs','fleurs|decoration florale',pending('Décrivez le style floral et la décoration complémentaire souhaités.')],
    ['Présentoirs','presentoirs',pending('Les présentoirs sont à étudier avec le format du buffet.')],
    ['Buffet à thème','buffet a theme',pending('Décrivez le thème souhaité pour étudier le dressage du buffet.')],
    ['Wedding planner','wedding planner|organisateur de mariage',pending('Précisez les coordonnées et le rôle de votre organisateur dans votre demande.')],
  ],
  paiement: [
    ['Échéance de l’acompte','quand payer l acompte|echeance de l acompte',pending('L’échéance de l’acompte reste à préciser dans le contrat.')],
    ['Paiement échelonné','paiement echelonne|payer en plusieurs fois',pending('Les possibilités de paiement échelonné restent à confirmer.')],
    ['Carte bancaire','carte bancaire|payer par carte',pending('Les moyens de paiement acceptés restent à confirmer.')],
    ['Virement','virement',pending('L’équipe précisera les moyens de paiement dans les modalités de réservation.')],
    ['Solde','payer le solde|echeance du solde',pending('L’échéance du solde reste à préciser dans le contrat.')],
    ['Remboursement','remboursement|rembourser',pending('Les modalités de remboursement restent à préciser dans le contrat.')],
  ],
  contact: [
    ['Téléphone','numero de telephone|votre numero',`Vous pouvez appeler Maison ZH au ${brand.phone}.`,'verified'],
    ['E-mail','adresse email|par mail|votre email',`Vous pouvez écrire à ${brand.email}.`,'verified'],
    ['Instagram','instagram|votre compte instagram','Retrouvez Maison ZH sur Instagram, @traiteur_maisonzh.','verified'],
    ['Réalisations','voir vos realisations|photos de vos evenements','Le compte Instagram de Maison ZH présente ses réalisations.','verified'],
    ['Avis','avis client|temoignages',pending('Les avis publiables doivent être validés par la Maison.')],
    ['Adresse professionnelle','adresse professionnelle|adresse postale',pending('L’adresse professionnelle à communiquer reste à valider.')],
    ['Visite','prendre rendez vous|visiter',pending('Contactez l’équipe pour étudier les possibilités de rendez-vous.')],
    ['Assurance','attestation assurance|assurance professionnelle',pending('Demandez les justificatifs nécessaires pour votre lieu de réception.')],
    ['WhatsApp','whatsapp',`L’utilisation de WhatsApp reste à confirmer. Vous pouvez appeler le ${brand.phone}.`],
  ],
};
export const normalize = (text:string) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim();
const dishes = new Map<string,string[]>();
for (const formula of Object.values(formulas)) {
  for (const dish of Object.values(formula.categories).flat()) {
    dishes.set(dish,[...(dishes.get(dish) ?? []),formula.name]);
  }
}
for (const [category, dishesInCategory] of Object.entries(sides)) {
  for (const dish of dishesInCategory) dishes.set(dish,[category.toLowerCase()]);
}
groups.plats = [...dishes].map(([dish,where]) => {
  const name=dish.replace(/ \(.*$/, '');
  const detail = dish.includes('supplément') ? ' Il s’agit d’un supplément sur devis.' : '';
  return [name,normalize(name),`${name} figure dans la carte provisoire (${where.join(', ')}).${detail}`,'provisional'];
});
export const knowledge = Object.entries(groups).flatMap(([category,values])=>values.map(([question,terms,answer,status='pending'])=>({
  id:normalize(category+' '+question).replaceAll(' ','-'),
  category,
  question,
  variants:terms.split('|').map(normalize),
  answer,
  status,
  reference:category==='plats'?'lib/catalog.ts':category,
  source:status==='provisional'?'Cartes provisoires Maison ZH':'Brief Maison ZH V3',
  action:category==='plats'?'/la-carte':status==='pending'?'/contact':'/devis',
  validatedAt:status==='verified'?'2026-12-09':null,
})));
export function matchKnowledge(question:string) {
  const text=' '+normalize(question)+' ';
  return knowledge.flatMap(entry=>{
    const matches=entry.variants.filter(term=>text.includes(' '+term+' '));
    return matches.length?[{entry,score:Math.max(...matches.map(term=>term.length))}]:[];
  }).sort((a,b)=>b.score-a.score).slice(0,2).map(item=>item.entry);
}
