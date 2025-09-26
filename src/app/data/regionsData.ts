export interface Region {
  id: string;
  name: string;
  category: "Balnéaire" | "Forestier" | "Saharien";
  description: string;
  image: string;
  weather: string;
  weatherDesc: string;
  coordinates: { lat: number; lng: number };
  pointsOfInterest: string[];
  activities: string[];
  bestTimeToVisit: string;
  accommodation: string[];
  transportation: string[];
  icon: string;
  iconColor: string;
  buttons: { text: string; color: string }[];
  highlights: string[];
  localCuisine: string[];
  culturalEvents: string[];
  accommodationDetails?: {
    [key: string]: {
      name: string;
      capacity: string;
      location: string;
      phone: string;
      email?: string;
      services: string[];
      activities: string[];
      culturalEvents?: string[];
      nearbyAttractions?: string[];
    };
  };
}

export const regionsData: Region[] = [
  // BALNÉAIRE REGIONS
  {
    id: "tunis-capital",
    name: "Tunis - La Capitale",
    category: "Balnéaire",
    description: "La capitale vibrante de la Tunisie avec ses médinas historiques, ses musées exceptionnels et son patrimoine culturel unique. Découvrez l'ancienne Carthage, la médina classée UNESCO et les quartiers modernes.",
    image: "/tourism.jpg",
    weather: "22°C",
    weatherDesc: "Ciel dégagé",
    coordinates: { lat: 36.8065, lng: 10.1815 },
    pointsOfInterest: [
      "Médina de Tunis (UNESCO)",
      "Site archéologique de Carthage",
      "Musée du Bardo",
      "Mosquée Zitouna",
      "Souk des Chéchias",
      "Village de Sidi Bou Saïd"
    ],
    activities: [
      "Visite des musées",
      "Shopping dans les souks",
      "Découverte de l'artisanat",
      "Promenade dans la médina",
      "Excursion à Carthage"
    ],
    bestTimeToVisit: "Mars à Mai, Septembre à Novembre",
    accommodation: [
      "Hôtels de luxe dans la ville moderne",
      "Maisons d'hôtes dans la médina",
      "Résidences touristiques"
    ],
    transportation: [
      "Métro léger",
      "Taxis",
      "Bus urbains",
      "Location de voiture"
    ],
    icon: "🏛️",
    iconColor: "bg-emerald-500",
    buttons: [
      { text: "Patrimoine", color: "bg-emerald-600" },
      { text: "Culture", color: "bg-stone-600" }
    ],
    highlights: [
      "Patrimoine mondial UNESCO",
      "Capitale culturelle",
      "Musées de renommée internationale"
    ],
    localCuisine: [
      "Couscous tunisien",
      "Brik à l'œuf",
      "Tajine tunisien",
      "Makroudh"
    ],
    culturalEvents: [
      "Festival de Carthage (été)",
      "Festival de la Médina (printemps)",
      "Nuits du Bardo (automne)"
    ]
  },
  {
    id: "bizerte-nord",
    name: "Bizerte - Le Nord",
    category: "Balnéaire",
    description: "Port historique du nord avec ses plages sauvages, son vieux port pittoresque et ses traditions maritimes. Découvrez la citadelle, les plages de sable fin et l'architecture andalouse.",
    image: "/tourism.jpg",
    weather: "21°C",
    weatherDesc: "Brise marine",
    coordinates: { lat: 37.2744, lng: 9.8739 },
    pointsOfInterest: [
      "Vieux port de Bizerte",
      "Citadelle de Bizerte",
      "Plage de Rimel",
      "Plage de Chatt Mami",
      "Zone humide d'Ichkeul"
    ],
    activities: [
      "Plongée sous-marine",
      "Pêche traditionnelle",
      "Randonnée côtière",
      "Visite du port historique",
      "Observation des oiseaux"
    ],
    bestTimeToVisit: "Mai à Octobre",
    accommodation: [
      "Hôtels en bord de mer",
      "Maisons d'hôtes traditionnelles",
      "Campings"
    ],
    transportation: [
      "Bus interurbains",
      "Taxis",
      "Location de voiture"
    ],
    icon: "⚓",
    iconColor: "bg-emerald-500",
    buttons: [
      { text: "Plages", color: "bg-emerald-600" },
      { text: "Histoire", color: "bg-stone-600" }
    ],
    highlights: [
      "Port historique",
      "Plages sauvages",
      "Traditions maritimes"
    ],
    localCuisine: [
      "Poisson grillé",
      "Couscous au poisson",
      "Salade de poulpe"
    ],
    culturalEvents: [
      "Festival de la mer (juillet)",
      "Fête du port (août)"
    ]
  },
  {
    id: "nabeul-hammamet",
    name: "Nabeul & Hammamet",
    category: "Balnéaire",
    description: "Le Cap Bon avec ses stations balnéaires de luxe, ses festivals culturels et son artisanat traditionnel. Hammamet et Nabeul offrent une combinaison parfaite de plages, culture et artisanat.",
    image: "/tourism.jpg",
    weather: "23°C",
    weatherDesc: "Vent léger",
    coordinates: { lat: 36.4512, lng: 10.7345 },
    pointsOfInterest: [
      "Médina de Hammamet",
      "Festival international de Hammamet",
      "Poteries de Nabeul",
      "Fort de Kelibia",
      "Plages de Korba"
    ],
    activities: [
      "Festivals culturels",
      "Shopping d'artisanat",
      "Plages privées",
      "Golf",
      "Spa et thalassothérapie"
    ],
    bestTimeToVisit: "Avril à Octobre",
    accommodation: [
      "Résorts de luxe",
      "Hôtels 5 étoiles",
      "Villas privées"
    ],
    transportation: [
      "Taxis",
      "Location de voiture",
      "Bus touristiques"
    ],
    icon: "🏖️",
    iconColor: "bg-emerald-500",
    buttons: [
      { text: "Festivals", color: "bg-emerald-600" },
      { text: "Artisanat", color: "bg-stone-600" }
    ],
    highlights: [
      "Festivals internationaux",
      "Artisanat traditionnel",
      "Plages de luxe"
    ],
    localCuisine: [
      "Poteries culinaires",
      "Pâtisseries orientales",
      "Fruits de mer"
    ],
    culturalEvents: [
      "Festival international de Hammamet (été)",
      "Foire de l'artisanat (printemps)"
    ]
  },
  {
    id: "sousse-monastir",
    name: "Sousse & Monastir",
    category: "Balnéaire",
    description: "Le Sahel tunisien avec ses plages dorées, ses médinas historiques et son patrimoine maritime exceptionnel. Sousse et Monastir offrent une expérience balnéaire authentique.",
    image: "/tourism.jpg",
    weather: "24°C",
    weatherDesc: "Brise marine",
    coordinates: { lat: 35.8256, lng: 10.6084 },
    pointsOfInterest: [
      "Médina de Sousse (UNESCO)",
      "Ribat de Monastir",
      "Musée archéologique de Sousse",
      "Plages de Sahloul",
      "Mausolée Bourguiba"
    ],
    activities: [
      "Visite de la médina",
      "Plongée sous-marine",
      "Sports nautiques",
      "Découverte du patrimoine",
      "Shopping traditionnel"
    ],
    bestTimeToVisit: "Mai à Octobre",
    accommodation: [
      "Hôtels en bord de mer",
      "Maisons d'hôtes",
      "Résidences touristiques"
    ],
    transportation: [
      "Taxis",
      "Bus urbains",
      "Location de voiture"
    ],
    icon: "🏺",
    iconColor: "bg-emerald-500",
    buttons: [
      { text: "Patrimoine", color: "bg-emerald-600" },
      { text: "Plages", color: "bg-stone-600" }
    ],
    highlights: [
      "Patrimoine UNESCO",
      "Plages dorées",
      "Histoire maritime"
    ],
    localCuisine: [
      "Couscous saharien",
      "Poisson frais",
      "Pâtisseries orientales"
    ],
    culturalEvents: [
      "Festival de Sousse (été)",
      "Fête de la mer (août)"
    ]
  },
  {
    id: "sfax-gabes",
    name: "Sfax & Gabès",
    category: "Balnéaire",
    description: "Ports historiques du centre avec architecture traditionnelle, oasis côtières et plages sauvages préservées. Découvrez l'ancien port de Sfax et les oasis de Gabès.",
    image: "/tourism.jpg",
    weather: "27°C",
    weatherDesc: "Chaud",
    coordinates: { lat: 34.7406, lng: 10.7603 },
    pointsOfInterest: [
      "Médina de Sfax",
      "Oasis de Gabès",
      "Plages de Zarzis",
      "Port de Sfax",
      "Marché aux épices"
    ],
    activities: [
      "Visite des oasis",
      "Découverte du port",
      "Shopping aux épices",
      "Plages sauvages",
      "Randonnée dans les palmeraies"
    ],
    bestTimeToVisit: "Octobre à Avril",
    accommodation: [
      "Hôtels en ville",
      "Maisons d'hôtes",
      "Auberges de jeunesse"
    ],
    transportation: [
      "Bus interurbains",
      "Taxis",
      "Location de voiture"
    ],
    icon: "🌴",
    iconColor: "bg-emerald-500",
    buttons: [
      { text: "Ports", color: "bg-emerald-600" },
      { text: "Oasis", color: "bg-stone-600" }
    ],
    highlights: [
      "Oasis côtières",
      "Port historique",
      "Plages sauvages"
    ],
    localCuisine: [
      "Couscous aux légumes",
      "Dattes fraîches",
      "Épices locales"
    ],
    culturalEvents: [
      "Fête des dattes (automne)",
      "Festival des oasis (printemps)"
    ]
  },
  {
    id: "djerba-zarzis",
    name: "Djerba & Zarzis",
    category: "Balnéaire",
    description: "L'île des rêves avec ses plages paradisiaques, ses traditions berbères authentiques et ses villages troglodytes. Djerba offre une expérience unique entre mer et désert.",
    image: "/tourism.jpg",
    weather: "26°C",
    weatherDesc: "Ensoleillé",
    coordinates: { lat: 33.875, lng: 10.8456 },
    pointsOfInterest: [
      "Houmt Souk",
      "Synagogue de la Ghriba",
      "Plages de Midoun",
      "Village de Guellala",
      "Musée du patrimoine"
    ],
    activities: [
      "Plages paradisiaques",
      "Découverte des traditions",
      "Shopping d'artisanat",
      "Visite des villages",
      "Excursions en mer"
    ],
    bestTimeToVisit: "Mars à Mai, Octobre à Décembre",
    accommodation: [
      "Hôtels de luxe",
      "Maisons d'hôtes traditionnelles",
      "Résorts all-inclusive"
    ],
    transportation: [
      "Avion (aéroport de Djerba)",
      "Ferry depuis le continent",
      "Location de voiture"
    ],
    icon: "🏝️",
    iconColor: "bg-emerald-500",
    buttons: [
      { text: "Nature", color: "bg-emerald-600" },
      { text: "Traditions", color: "bg-stone-600" }
    ],
    highlights: [
      "Île paradisiaque",
      "Traditions berbères",
      "Plages exceptionnelles"
    ],
    localCuisine: [
      "Poisson frais",
      "Couscous aux fruits de mer",
      "Pâtisseries berbères"
    ],
    culturalEvents: [
      "Festival de Djerba (printemps)",
      "Fête des traditions (automne)"
    ]
  },

  // FORESTIER REGIONS
  {
    id: "jendouba-ain-draham",
    name: "Jendouba & Ain Draham",
    category: "Forestier",
    description: "Forêts de pins du nord-ouest avec stations thermales, randonnées nature et traditions culinaires. Découvrez les forêts de pins, les sources thermales et l'artisanat local.",
    image: "/tourism.jpg",
    weather: "18°C",
    weatherDesc: "Fraîcheur forestière",
    coordinates: { lat: 36.5011, lng: 8.7742 },
    pointsOfInterest: [
      "Forêt d'Ain Draham",
      "Station thermale",
      "Cascades naturelles",
      "Artisanat du liège",
      "Réserves naturelles"
    ],
    activities: [
      "Randonnée en forêt",
      "Thermalisme",
      "Observation de la faune",
      "Artisanat local",
      "Photographie nature"
    ],
    bestTimeToVisit: "Mai à Septembre",
    accommodation: [
      "Hôtels thermaux",
      "Gîtes ruraux",
      "Campings"
    ],
    transportation: [
      "Bus interurbains",
      "Taxis",
      "Location de voiture"
    ],
    icon: "🌲",
    iconColor: "bg-emerald-500",
    buttons: [
      { text: "Nature", color: "bg-emerald-600" },
      { text: "Thermalisme", color: "bg-stone-600" }
    ],
    highlights: [
      "Forêts de pins",
      "Sources thermales",
      "Artisanat traditionnel"
    ],
    localCuisine: [
      "Plats aux champignons",
      "Miel de forêt",
      "Fromages locaux"
    ],
    culturalEvents: [
      "Fête de la forêt (printemps)",
      "Festival du miel (été)"
    ]
  },
  {
    id: "kasserine-chambi",
    name: "Kasserine & Chambi",
    category: "Forestier",
    description: "Parc national du Chambi avec randonnées en montagne, observation de la faune et découverte des sites archéologiques. Le plus haut sommet de Tunisie vous attend.",
    image: "/tourism.jpg",
    weather: "16°C",
    weatherDesc: "Montagne",
    coordinates: { lat: 35.167, lng: 8.836 },
    pointsOfInterest: [
      "Parc national du Chambi",
      "Site archéologique de Sbeïtla",
      "Mont Chambi (1544m)",
      "Oasis de montagne",
      "Musée archéologique"
    ],
    activities: [
      "Randonnée en montagne",
      "Observation de la faune",
      "Visite archéologique",
      "Photographie",
      "Escalade"
    ],
    bestTimeToVisit: "Mars à Mai, Septembre à Novembre",
    accommodation: [
      "Auberges de montagne",
      "Gîtes ruraux",
      "Campings"
    ],
    transportation: [
      "Bus interurbains",
      "Taxis",
      "Location de voiture"
    ],
    icon: "⛰️",
    iconColor: "bg-emerald-500",
    buttons: [
      { text: "Nature", color: "bg-emerald-600" },
      { text: "Archéologie", color: "bg-stone-600" }
    ],
    highlights: [
      "Plus haut sommet de Tunisie",
      "Parc national",
      "Sites archéologiques"
    ],
    localCuisine: [
      "Plats de montagne",
      "Fromages locaux",
      "Miel sauvage"
    ],
    culturalEvents: [
      "Fête de la montagne (printemps)",
      "Festival de randonnée (automne)"
    ]
  },
  {
    id: "siliana-makthar",
    name: "Siliana & Makthar",
    category: "Forestier",
    description: "Sites archéologiques romains et forêts de chênes avec randonnées nature et découverte du patrimoine antique. Explorez l'ancienne Mactaris et ses vestiges romains.",
    image: "/tourism.jpg",
    weather: "19°C",
    weatherDesc: "Temps clair",
    coordinates: { lat: 36.0833, lng: 9.3667 },
    pointsOfInterest: [
      "Site archéologique de Makthar",
      "Forêts de chênes",
      "Musée archéologique",
      "Temples romains",
      "Théâtre antique"
    ],
    activities: [
      "Visite archéologique",
      "Randonnée en forêt",
      "Photographie",
      "Découverte historique",
      "Observation de la nature"
    ],
    bestTimeToVisit: "Mars à Mai, Septembre à Novembre",
    accommodation: [
      "Hôtels en ville",
      "Gîtes ruraux",
      "Auberges"
    ],
    transportation: [
      "Bus interurbains",
      "Taxis",
      "Location de voiture"
    ],
    icon: "🏛️",
    iconColor: "bg-emerald-500",
    buttons: [
      { text: "Archéologie", color: "bg-emerald-600" },
      { text: "Nature", color: "bg-stone-600" }
    ],
    highlights: [
      "Site archéologique majeur",
      "Forêts de chênes",
      "Patrimoine romain"
    ],
    localCuisine: [
      "Plats traditionnels",
      "Fromages locaux",
      "Fruits de saison"
    ],
    culturalEvents: [
      "Festival archéologique (printemps)",
      "Fête de la forêt (automne)"
    ]
  },
  {
    id: "kairouan-centre",
    name: "Kairouan - Centre",
    category: "Forestier",
    description: "Ville sainte et sites archéologiques avec mosquées historiques et amphithéâtres romains. Découvrez la première ville musulmane d'Afrique du Nord et ses trésors architecturaux.",
    image: "/tourism.jpg",
    weather: "25°C",
    weatherDesc: "Temps clair",
    coordinates: { lat: 35.6781, lng: 10.0963 },
    pointsOfInterest: [
      "Grande Mosquée de Kairouan",
      "Amphithéâtre d'El Jem",
      "Site de Sbeïtla",
      "Mosquée des Trois Portes",
      "Souk des tapis"
    ],
    activities: [
      "Visite des mosquées",
      "Découverte archéologique",
      "Shopping d'artisanat",
      "Photographie",
      "Découverte spirituelle"
    ],
    bestTimeToVisit: "Octobre à Avril",
    accommodation: [
      "Hôtels en ville",
      "Maisons d'hôtes",
      "Auberges traditionnelles"
    ],
    transportation: [
      "Bus interurbains",
      "Taxis",
      "Location de voiture"
    ],
    icon: "🕌",
    iconColor: "bg-emerald-500",
    buttons: [
      { text: "Religieux", color: "bg-emerald-600" },
      { text: "Archéologie", color: "bg-stone-600" }
    ],
    highlights: [
      "Ville sainte",
      "Patrimoine islamique",
      "Sites archéologiques"
    ],
    localCuisine: [
      "Couscous traditionnel",
      "Pâtisseries orientales",
      "Thé à la menthe"
    ],
    culturalEvents: [
      "Festival de Kairouan (printemps)",
      "Fête religieuse (automne)"
    ]
  },

  // SAHARIEN REGIONS
  {
    id: "tozeur-nefta",
    name: "Tozeur & Nefta",
    category: "Saharien",
    description: "Oasis du désert avec palmeraies, architecture traditionnelle et découverte du patrimoine saharien. Explorez les oasis de Tozeur et Nefta, véritables joyaux du désert.",
    image: "/tourism.jpg",
    weather: "28°C",
    weatherDesc: "Désertique",
    coordinates: { lat: 33.92, lng: 8.1214 },
    pointsOfInterest: [
      "Oasis de Tozeur",
      "Oasis de Nefta",
      "Musée du patrimoine",
      "Palmeraies",
      "Architecture traditionnelle"
    ],
    activities: [
      "Promenade dans les oasis",
      "Découverte des palmeraies",
      "Visite des musées",
      "Photographie",
      "Dégustation de dattes"
    ],
    bestTimeToVisit: "Octobre à Avril",
    accommodation: [
      "Hôtels dans les oasis",
      "Maisons d'hôtes traditionnelles",
      "Auberges du désert"
    ],
    transportation: [
      "Avion (aéroport de Tozeur)",
      "Bus interurbains",
      "Location de voiture"
    ],
    icon: "🌴",
    iconColor: "bg-emerald-500",
    buttons: [
      { text: "Oasis", color: "bg-emerald-600" },
      { text: "Patrimoine", color: "bg-stone-600" }
    ],
    highlights: [
      "Oasis du désert",
      "Palmeraies exceptionnelles",
      "Architecture traditionnelle"
    ],
    localCuisine: [
      "Dattes fraîches",
      "Couscous saharien",
      "Thé à la menthe"
    ],
    culturalEvents: [
      "Festival des oasis (automne)",
      "Fête des dattes (hiver)"
    ]
  },
  {
    id: "douz-kebili",
    name: "Douz & Kébili",
    category: "Saharien",
    description: "Porte du Sahara avec dunes, randonnées chamelières et découverte de la culture nomade. Douz est la véritable porte d'entrée du Grand Erg Oriental.",
    image: "/tourism.jpg",
    weather: "30°C",
    weatherDesc: "Désertique",
    coordinates: { lat: 33.4669, lng: 9.0167 },
    pointsOfInterest: [
      "Grand Erg Oriental",
      "Dunes de Douz",
      "Marché du jeudi",
      "Musée du Sahara",
      "Oasis de Kébili"
    ],
    activities: [
      "Randonnée chamelière",
      "Surf des dunes",
      "Observation des étoiles",
      "Visite des nomades",
      "Photographie du désert"
    ],
    bestTimeToVisit: "Octobre à Avril",
    accommodation: [
      "Hôtels du désert",
      "Bivouacs nomades",
      "Auberges traditionnelles"
    ],
    transportation: [
      "Bus interurbains",
      "Taxis",
      "Location de voiture"
    ],
    icon: "🐪",
    iconColor: "bg-emerald-500",
    buttons: [
      { text: "Désert", color: "bg-emerald-600" },
      { text: "Nomades", color: "bg-stone-600" }
    ],
    highlights: [
      "Porte du Sahara",
      "Dunes exceptionnelles",
      "Culture nomade"
    ],
    localCuisine: [
      "Couscous saharien",
      "Thé nomade",
      "Dattes du désert"
    ],
    culturalEvents: [
      "Festival du Sahara (décembre)",
      "Fête des nomades (hiver)"
    ]
  },
  {
    id: "tataouine-ksour",
    name: "Tataouine & Ksour",
    category: "Saharien",
    description: "Villages troglodytes et ksour berbères dans le désert du Sahara tunisien. Découvrez l'architecture troglodyte unique et les traditions berbères préservées.",
    image: "/tourism.jpg",
    weather: "29°C",
    weatherDesc: "Désertique",
    coordinates: { lat: 32.927, lng: 10.451 },
    pointsOfInterest: [
      "Ksar Ouled Soltane",
      "Village de Chenini",
      "Ksar Hadada",
      "Désert de Tataouine",
      "Musée des traditions"
    ],
    activities: [
      "Visite des ksour",
      "Découverte troglodyte",
      "Randonnée dans le désert",
      "Photographie",
      "Découverte culturelle"
    ],
    bestTimeToVisit: "Octobre à Avril",
    accommodation: [
      "Hôtels du désert",
      "Maisons troglodytes",
      "Auberges traditionnelles"
    ],
    transportation: [
      "Bus interurbains",
      "Taxis",
      "Location de voiture"
    ],
    icon: "🏜️",
    iconColor: "bg-emerald-500",
    buttons: [
      { text: "Désert", color: "bg-emerald-600" },
      { text: "Berbère", color: "bg-stone-600" }
    ],
    highlights: [
      "Architecture troglodyte",
      "Ksour berbères",
      "Traditions préservées"
    ],
    localCuisine: [
      "Couscous berbère",
      "Thé du désert",
      "Pain traditionnel"
    ],
    culturalEvents: [
      "Festival des ksour (printemps)",
      "Fête berbère (automne)"
    ]
  },
  {
    id: "gafsa-metlaoui",
    name: "Gafsa & Metlaoui",
    category: "Saharien",
    description: "Oasis du sud-ouest avec patrimoine minier, sources thermales et découverte de l'histoire industrielle. Explorez les anciennes mines de phosphates et les oasis préservées.",
    image: "/tourism.jpg",
    weather: "27°C",
    weatherDesc: "Désertique",
    coordinates: { lat: 34.4257, lng: 8.775 },
    pointsOfInterest: [
      "Oasis de Gafsa",
      "Anciennes mines de Metlaoui",
      "Sources thermales",
      "Musée minier",
      "Palmeraies traditionnelles"
    ],
    activities: [
      "Visite des mines",
      "Thermalisme",
      "Découverte des oasis",
      "Photographie industrielle",
      "Randonnée saharienne"
    ],
    bestTimeToVisit: "Octobre à Avril",
    accommodation: [
      "Hôtels en ville",
      "Auberges thermales",
      "Maisons d'hôtes"
    ],
    transportation: [
      "Bus interurbains",
      "Taxis",
      "Location de voiture"
    ],
    icon: "⛏️",
    iconColor: "bg-emerald-500",
    buttons: [
      { text: "Mines", color: "bg-emerald-600" },
      { text: "Oasis", color: "bg-stone-600" }
    ],
    highlights: [
      "Patrimoine minier",
      "Oasis préservées",
      "Sources thermales"
    ],
    localCuisine: [
      "Couscous minier",
      "Dattes d'oasis",
      "Thé saharien"
    ],
    culturalEvents: [
      "Fête des mineurs (printemps)",
      "Festival des oasis (automne)"
    ]
  },
  {
    id: "beja-dougga",
    name: "Béja & Dougga",
    category: "Forestier",
    description: "Région à vocation agricole historique, ancien grenier à blé de Rome, avec des paysages vallonnés et un patrimoine archéologique exceptionnel. Découvrez Dougga, site UNESCO, et Testour, ville mauresque. La région offre les plaisirs d'un site directement en bord de mer avec sa propre plage et la richesse de la campagne intérieure.",
    image: "/tourism.jpg",
    weather: "20°C",
    weatherDesc: "Temps clair",
    coordinates: { lat: 36.7333, lng: 9.1817 },
    pointsOfInterest: [
      "Site archéologique de Dougga (UNESCO)",
      "Ville mauresque de Testour",
      "Grande Mosquée de Testour (17e siècle)",
      "Viaduc de Béja (19e siècle)",
      "Barrage de Sidi El Barrak",
      "Barrage de la Medjerda",
      "Route panoramique de Nefza",
      "Cap Négro sur la côte sauvage",
      "Forêt de chênes-lièges de Nefza",
      "El Faouar",
      "Djebba"
    ],
    activities: [
      "Visite du site archéologique de Dougga",
      "Découverte de Testour et sa mosquée",
      "Randonnée dans les paysages vallonnés",
      "Photographie des ouvrages d'art",
      "Découverte du patrimoine agricole",
      "Observation des paysages de la Medjerda",
      "Randonnée en forêt de chênes-lièges",
      "Circuit en kayak au barrage de Sidi Baraak",
      "Tennis et skateboard",
      "VTT et randonnée pédestre"
    ],
    bestTimeToVisit: "Mars à Mai, Septembre à Novembre",
    accommodation: [
      "Zoueraa Camping and Vacation Center (50 lits en tentes)",
      "Complexe de jeunes de Béja (40 lits, 2 lits par chambre)",
      "Hôtels en ville de Béja",
      "Maisons d'hôtes traditionnelles"
    ],
    transportation: [
      "Bus interurbains",
      "Taxis",
      "Location de voiture",
      "Tunis à Béja: 116 km",
      "Béja à Nefza: 38 km"
    ],
    icon: "🌾",
    iconColor: "bg-emerald-500",
    buttons: [
      { text: "Archéologie", color: "bg-emerald-600" },
      { text: "Agriculture", color: "bg-stone-600" }
    ],
    highlights: [
      "Site UNESCO de Dougga",
      "Ancien grenier à blé de Rome",
      "Paysages vallonnés exceptionnels",
      "Patrimoine mauresque de Testour",
      "Ouvrages d'art remarquables",
      "Forêt de chênes-lièges de Nefza",
      "Plage privée du centre Zoueraa"
    ],
    localCuisine: [
      "Produits céréaliers traditionnels",
      "Huile d'olive Chétoui (variété réputée)",
      "Vins locaux (tradition des Pères Blancs)",
      "Spécialités agricoles régionales",
      "Produits de la forêt de Nefza"
    ],
    culturalEvents: [
      "Festival international de malouf et musique arabe traditionnelle (Testour)",
      "Festival des produits de la forêt de Nefza (printemps)",
      "Fête de l'agriculture (printemps)",
      "Journées du patrimoine (automne)"
    ],
    // Additional detailed information
    accommodationDetails: {
      zoueraa: {
        name: "Zoueraa Camping and Vacation Center",
        capacity: "50 lits en tentes",
        location: "P Ouechtéta, Béja 9000",
        phone: "+216 97 218 046",
        services: [
          "Petit déjeuner",
          "Déjeuner", 
          "Dîner",
          "Pique-nique",
          "Parking",
          "Plage privée"
        ],
        activities: [
          "Randonnée",
          "Natation",
          "Circuit en kayak au barrage de Sidi Baraak"
        ],
        culturalEvents: [
          "Festival des produits de la forêt de Nefza (printemps)"
        ]
      },
      complexe: {
        name: "Complexe de jeunes de Béja",
        capacity: "40 lits (2 lits par chambre)",
        location: "Rue de l'Environnement, 9000 Béja, Tunisie",
        phone: "+216 78 453 621",
        email: "complexe.des.jeunes.beja2019@gmail.com",
        services: [
          "Accès internet",
          "Connexion Wifi",
          "Garage à vélos",
          "Jardin",
          "Salle de réunion",
          "Parking",
          "Petit déjeuner",
          "Déjeuner",
          "Dîner",
          "Pique-nique"
        ],
        activities: [
          "Tennis",
          "Skateboard",
          "VTT",
          "Randonnée"
        ],
        nearbyAttractions: [
          "Site de Dougga",
          "El Faouar",
          "Djebba",
          "Ville de Testour"
        ]
      }
    }
  }
];
