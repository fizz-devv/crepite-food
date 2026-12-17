export const SITE_URL = "https://crepite-food.vercel.app";

export interface TourStop {
  id: string;
  dayOfWeek: number; // 1 = Lundi ... 4 = Jeudi
  dayName: string;
  serviceLabel: string;
  startHour: number;
  startMinute: number;
  endHour: number;
  endMinute: number;
  timeDisplay: string;
  spotName: string;
  street: string;
  postalCode: string;
  city: string;
  mapsDirectionsUrl: string;
}

export interface MenuItem {
  name: string;
  price: string;
  description?: string;
  note?: string;
}

export interface EventReview {
  author: string;
  occasion: string;
  date: string;
  quote: string;
}

export const CREPITE = {
  name: "Crépite",
  brandAlt: "Crépite Food",
  tagline: "Crêpes & galettes originales maison à Rennes",
  subtitle:
    "Food-truck artisanal & traiteur événementiel en Ille-et-Vilaine, cuisiné avec des produits frais et locaux.",
  founder: "Mélinda Briens",
  founderFirstName: "Mélinda",
  launchedDisplay: "Juillet 2023",
  legalName: "CREPITE",
  legalForm: "Société par actions simplifiée (SAS)",
  siren: "953 014 180",
  siret: "953 014 180 00012",
  rcs: "RCS Rennes",
  naf: "56.10C — Restauration de type rapide",
  address: {
    street: "6 La Hunelais",
    postalCode: "35830",
    city: "Betton",
    region: "Ille-et-Vilaine (35), Bretagne",
    full: "6 La Hunelais, 35830 Betton",
  },
  phone: {
    display: "06 60 14 12 10",
    e164: "+33660141210",
    href: "tel:+33660141210",
    smsHref: "sms:+33660141210",
  },
  email: {
    display: "crepite.food@gmail.com",
    href: "mailto:crepite.food@gmail.com",
    devisHref:
      "mailto:crepite.food@gmail.com?subject=Demande%20de%20devis%20%E2%80%94%20Cr%C3%A9pite%20Food%20(Privatisation%20%2F%20Traiteur)&body=Bonjour%20M%C3%A9linda%2C%0A%0AJe%20souhaiterais%20un%20devis%20pour%20un%20%C3%A9v%C3%A9nement%20%3A%0A-%20Date%20souhait%C3%A9e%20%3A%0A-%20Type%20d%27%C3%A9v%C3%A9nement%20(entreprise%2C%20mariage%2C%20anniversaire%2C%20bapt%C3%AAme...)%20%3A%0A-%20Format%20(food-truck%20ou%20plateaux%20traiteur%20%2F%20livraison)%20%3A%0A-%20Nombre%20de%20convives%20estim%C3%A9%20%3A%0A-%20Commune%20%2F%20lieu%20%3A%0A%0AMerci%20d%27avance%20!",
  },
  rating: {
    value: 4.8,
    display: "4,8",
    count: 24,
    fiveStarCount: 22,
    source: "avis Google",
  },
  links: {
    instagram: "https://www.instagram.com/crepite_food/",
    instagramHandle: "@crepite_food",
    facebook: "https://www.facebook.com/profile.php?id=61555502949339",
    facebookLabel: "Crépite",
    googleMapsHq:
      "https://www.google.com/maps/dir/?api=1&destination=6+La+Hunelais+35830+Betton+France",
  },
  paymentMethods: ["Carte bancaire", "Ticket restaurant", "Chèque", "Espèces"],
} as const;

export const NAV_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/tournee", label: "Tournée" },
  { href: "/galettes-crepes", label: "La Carte" },
  { href: "/traiteur", label: "Traiteur & Événements" },
  { href: "/contact", label: "Contact" },
] as const;

export const WEEKLY_TOUR: TourStop[] = [
  {
    id: "lundi-viasilva",
    dayOfWeek: 1,
    dayName: "Lundi",
    serviceLabel: "Midi",
    startHour: 11,
    startMinute: 30,
    endHour: 14,
    endMinute: 0,
    timeDisplay: "11h30 – 14h00",
    spotName: "ViaSilva · Sopra-Steria Group",
    street: "845 Avenue des Champs Blancs",
    postalCode: "35510",
    city: "Cesson-Sévigné",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=845+Avenue+des+Champs+Blancs+35510+Cesson-Sevigne+France",
  },
  {
    id: "mardi-la-ruche",
    dayOfWeek: 2,
    dayName: "Mardi",
    serviceLabel: "Midi",
    startHour: 11,
    startMinute: 30,
    endHour: 14,
    endMinute: 0,
    timeDisplay: "11h30 – 14h00",
    spotName: "Co-working La Ruche",
    street: "19 Rue Louis Kérautret Botmel",
    postalCode: "35000",
    city: "Rennes",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=19+Rue+Louis+Kerautret+Botmel+35000+Rennes+France",
  },
  {
    id: "mercredi-safege",
    dayOfWeek: 3,
    dayName: "Mercredi",
    serviceLabel: "Midi",
    startHour: 11,
    startMinute: 30,
    endHour: 14,
    endMinute: 30,
    timeDisplay: "11h30 – 14h30",
    spotName: "Safege SUEZ",
    street: "Rue du Général de Gaulle",
    postalCode: "35760",
    city: "Saint-Grégoire",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Safege+SUEZ+Rue+du+General+de+Gaulle+35760+Saint-Gregoire+France",
  },
  {
    id: "jeudi-initia",
    dayOfWeek: 4,
    dayName: "Jeudi",
    serviceLabel: "Midi",
    startHour: 11,
    startMinute: 30,
    endHour: 14,
    endMinute: 30,
    timeDisplay: "11h30 – 14h30",
    spotName: "Initia (Cleunay)",
    street: "20 Rue Jules Vallès",
    postalCode: "35000",
    city: "Rennes",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=20+Rue+Jules+Valles+35000+Rennes+France",
  },
];

export const FORMULE_MENU = {
  title: "Formule Menu",
  price: "14 €",
  composition: "1 Basile + 1 Crêpe + 1 Boisson",
  drinksNote: "Eau plate ou pétillante, Fuze Tea ou Breizh Cola",
} as const;

export const GALETTES_CARTE: MenuItem[] = [
  {
    name: "La Basile",
    price: "8 €",
    description: "Emmental français, œuf plein air, jambon blanc",
    note: "+0,50 € / suppl. : oignons confits, chèvre, tomates confites",
  },
  {
    name: "La Gabin",
    price: "8,50 €",
    description: "Comté fondu, émincés de poulet, confit d'oignons, tomates confites",
  },
  {
    name: "La Gaspard",
    price: "9,50 €",
    description: "Emmental, effilochés de canard, carottes fondantes au persil",
  },
  {
    name: "La Louison",
    price: "9,50 €",
    description:
      "Patates douces rôties au miel, gorgonzola, noix concassées, jambon serrano",
  },
];

export const CREPES_CARTE: MenuItem[] = [
  { name: "Beurre – Sucre cassonade", price: "3,50 €" },
  { name: "Nutella", price: "4 €" },
  { name: "Caramel au beurre salé", price: "4 €" },
  { name: "Chocolat noir maison", price: "4 €" },
  { name: "Pâte de spéculos", price: "4 €" },
  {
    name: "Confitures BIO",
    price: "4 €",
    note: "Parfums selon disponibilités",
  },
];

export const BOISSONS_CARTE: MenuItem[] = [
  { name: "Eau (plate ou pétillante)", price: "2 €" },
  { name: "Fuze Tea ou Breizh Cola", price: "2,50 €" },
  { name: "Thé glacé BIO Charitea", price: "4 €" },
  { name: "Limonade citron vert BIO", price: "4 €" },
  { name: "Cidre brut Le Lamballais", price: "4 €" },
  { name: "Bière blonde Skumenn", price: "4,50 €" },
];

export const EVENT_REVIEWS: EventReview[] = [
  {
    author: "Dorian L.",
    occasion: "Événement d'entreprise · ~80 personnes",
    date: "Juillet 2025",
    quote:
      "Tout s'est parfaitement déroulé pour nos 80 convives. Merci pour votre professionnalisme, votre réactivité et votre grande flexibilité. Tout le monde s'est régalé !",
  },
  {
    author: "David R.",
    occasion: "Veille de mariage · 50 invités",
    date: "Juin 2025",
    quote:
      "Mélinda a très bien géré nos 50 invités avec une galette-saucisse exceptionnelle et des crêpes garnies délicieuses. Produits de qualité, réponse et devis rapides.",
  },
  {
    author: "Delphine D.",
    occasion: "Baptême · ~40 personnes",
    date: "Mai 2025",
    quote:
      "Les galettes et les crêpes ont fait l'unanimité auprès de nos 40 invités, et Mélinda est d'une grande gentillesse. Nous recommandons à 100 % !",
  },
];

export const CATERING_GALLERY = [
  {
    src: "/images/buffet-traiteur.jpg",
    alt: "Buffet traiteur extérieur Crépite : mini-galettes garnies, roulés de sarrasin, chips de blé noir et crudités",
    caption: "Buffet cocktail — mini-galettes, roulés & chips de sarrasin",
  },
  {
    src: "/images/plateau-crepes-gouter.jpg",
    alt: "Plateaux de crêpes sucrées pliées en éventail avec brochettes de fruits frais et garnitures — Crépite Food",
    caption: "Goûter sucré — crêpes pliées, brochettes de fruits & garnitures",
  },
  {
    src: "/images/plateau-mignardises.jpg",
    alt: "Plateau apéritif de mignardises salées sur mini-galettes de sarrasin — Crépite",
    caption: "Plateaux mignardises apéro — assortiments salés",
  },
  {
    src: "/images/boites-traiteur.jpg",
    alt: "Boîtes traiteur Crépite prêtes à livrer avec bouchées apéritives et roulés",
    caption: "Boîtes traiteur — prêtes à poser (livraison possible)",
  },
] as const;

export function buildFoodEstablishmentJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    name: `${CREPITE.name} (${CREPITE.brandAlt})`,
    description:
      "Food-truck de crêpes et galettes originales maison à Rennes, Cesson-Sévigné, Saint-Grégoire et Betton. Galettes dès 8 €, formule menu à 14 €, prestations food-truck et traiteur événementiel en Ille-et-Vilaine.",
    url: SITE_URL,
    telephone: CREPITE.phone.e164,
    email: CREPITE.email.display,
    priceRange: "€",
    servesCuisine: ["Crêpes", "Galettes bretonnes", "Traiteur événementiel"],
    image: [
      `${SITE_URL}/images/melinda-crepite.webp`,
      `${SITE_URL}/images/remorque-crepite.jpg`,
      `${SITE_URL}/images/galette-louison.jpg`,
      `${SITE_URL}/images/buffet-traiteur.jpg`,
    ],
    logo: `${SITE_URL}/images/logo-crepite-bordeaux.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: CREPITE.address.street,
      postalCode: CREPITE.address.postalCode,
      addressLocality: CREPITE.address.city,
      addressRegion: "Bretagne",
      addressCountry: "FR",
    },
    areaServed: [
      { "@type": "City", name: "Rennes" },
      { "@type": "City", name: "Betton" },
      { "@type": "City", name: "Cesson-Sévigné" },
      { "@type": "City", name: "Saint-Grégoire" },
      { "@type": "AdministrativeArea", name: "Ille-et-Vilaine" },
    ],
    paymentAccepted: "Carte bancaire, Ticket restaurant, Chèque, Espèces",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Monday",
        opens: "11:30",
        closes: "14:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Tuesday",
        opens: "11:30",
        closes: "14:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Wednesday",
        opens: "11:30",
        closes: "14:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Thursday",
        opens: "11:30",
        closes: "14:30",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: CREPITE.rating.value,
      reviewCount: CREPITE.rating.count,
      bestRating: 5,
    },
    sameAs: [CREPITE.links.instagram, CREPITE.links.facebook],
  };
}
