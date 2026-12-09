import mediaManifest from './media-manifest.json';

export const story = [
  'Tout commence en 2018, mais la passion de Zahra pour la cuisine remonte à bien plus loin.',
  'Issue d’une famille de restaurateurs, elle grandit dans un univers où la gastronomie, la générosité et l’art de recevoir occupent une place essentielle. Son père, à la tête d’un restaurant marocain géré en famille, devient sa plus grande source d’inspiration.',
  'Dans une cuisine aménagée au sein du garage de ses parents, Zahra donne naissance à Maison ZH. Elle partage ses premières créations sur les réseaux sociaux. Le bouche-à-oreille fait son œuvre et les premières réceptions se multiplient.',
  'Avec le Brunch des influenceurs, Zahra explore de nouveaux formats de réception. Elle structure ensuite son entreprise, s’entoure d’une équipe et développe son expertise auprès d’une clientèle professionnelle.',
  'Aujourd’hui, Maison ZH accompagne entreprises et particuliers avec son équipe et son réseau de partenaires événementiels.',
];
export const timeline = [
  {period:'Les racines', title:'Une passion héritée', description:'Dans le restaurant marocain familial, le père de Zahra lui transmet le goût de la cuisine et de l’accueil.'},
  {period:'2018', title:'La naissance d’une Maison', description:'Zahra aménage une cuisine dans le garage familial et y lance Maison ZH.'},
  {period:'Les premières réceptions', title:'Le goût du partage', description:'Les premières créations circulent sur les réseaux sociaux. Le bouche-à-oreille fait grandir les réceptions privées.'},
  {period:'Le Brunch des influenceurs', title:'Imaginer de nouvelles expériences', description:'Zahra explore un autre format de réception avec son concept de brunch.'},
  {period:'Une nouvelle ambition', title:'Donner une nouvelle dimension', description:'Maison ZH constitue son équipe et tisse un réseau de partenaires événementiels.'},
  {period:'Aujourd’hui', title:'Une Maison tournée vers l’événementiel', description:'L’équipe accompagne les entreprises et les particuliers dans la préparation de leur réception.'},
];
export const services = {
  entreprises: { title: 'Recevoir au nom de votre entreprise.', label: 'Entreprises', image: 'equipe-buffet', description: 'Cocktails, lancements, séminaires et réceptions d’entreprise en Île-de-France. Maison ZH vous accompagne jusqu’à 500 convives.', event: 'corporate', details: ['Cocktails et lancements', 'Séminaires et repas d’équipe', 'Buffets et réceptions professionnelles'] },
  'evenements-prives': { title: 'Les moments qui se partagent.', label: 'Événements privés', image: 'buffet-fleuri', description: 'De la table en famille aux grandes célébrations, une réception pensée autour de ceux que vous rassemblez.', event: 'private', details: ['Mariages et fiançailles', 'Anniversaires et réceptions privées', 'Chef à domicile'] },
  'prestations/mariages': { title: 'Une table à votre image.', label: 'Mariages & fiançailles', image: 'cadre-gourmand', description: 'Maison ZH accompagne mariages, fiançailles et réceptions similaires jusqu’à 300 convives.', event: 'wedding', details: ['Cocktail de bienvenue', 'Plat central ou à l’assiette, selon votre projet', 'Une réception à composer ensemble'] },
  'prestations/chef-a-domicile': { title: 'Le plaisir de recevoir chez soi.', label: 'Chef à domicile', image: 'geste-en-cuisine', description: 'Une expérience gastronomique à domicile, à partir de 10 convives et sur devis.', event: 'chef', details: ['Un menu à définir ensemble', 'Organisation selon le lieu et la réception'] },
  'prestations/gastronomie-marocaine': { title: 'Le Maroc, de table en table.', label: 'Gastronomie marocaine', image: 'moroccan', description: 'Du restaurant familial aux tables de Maison ZH, un héritage vivant. La maison dispose d’une carte marocaine à découvrir avec l’équipe.', event: 'private', details: ['Pastillas', 'Tajine de veau aux pruneaux', 'Salades marocaines et briwates'] },
} as const;
export const {photos: galleryPhotos, video: galleryVideo, portrait: founderPhoto} = mediaManifest;

// Keep older entries available for notebooks saved before the media refresh.
export const media = [
  ...galleryPhotos,
  { src: '/media/hero.webp', position: '50% 50%', id: 'hero', label: 'L’art de recevoir', category: 'Réceptions', alt: 'Table de réception ensoleillée, nappage ivoire et pièces cocktail', caption: 'Image d’ambiance générée', source: 'ImageGen', authorization: 'illustration', status: 'provisional' },
  { src: '/media/corporate.webp', position: '50% 50%', id: 'corporate', label: 'Le cocktail', category: 'Entreprises', alt: 'Pièces cocktail dressées pour une réception', caption: 'Image d’ambiance générée', source: 'ImageGen', authorization: 'illustration', status: 'provisional' },
  { src: '/media/private.webp', position: '50% 50%', id: 'private', label: 'La table de fête', category: 'Réceptions', alt: 'Table de réception privée aux fleurs blanches', caption: 'Image d’ambiance générée', source: 'ImageGen', authorization: 'illustration', status: 'provisional' },
  { src: '/media/moroccan.webp', position: '50% 50%', id: 'moroccan', label: 'Les saveurs marocaines', category: 'Gastronomie', alt: 'Table avec pastilla et vaisselle artisanale', caption: 'Image d’ambiance générée', source: 'ImageGen', authorization: 'illustration', status: 'provisional' },
];
