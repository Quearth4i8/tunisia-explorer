export type RegionFacility = {
  name: string;
  type: "CJ" | "MJ" | "CCV" | string;
  description?: string;
  services?: string[];
  capacity?: string;
  address?: string;
  phone?: string;
  activitiesSports?: string[];
  activitiesCulture?: string[];
};

export type RegionData = {
  slug: string;
  title: string;
  intro: string[];
  highlights: { title: string; text: string }[];
  facilities: RegionFacility[];
  logistics: {
    access?: { label: string; value: string }[];
  };
};

export const beja: RegionData = {
  slug: "beja",
  title: "Béja",
  intro: [
    "Béja est une région à vocation agricole qui remonte à l'époque romaine. Elle était considérée comme le grenier à blé de Rome.",
    "Outre sa production céréalière, la région est connue pour sa viticulture (introduite par les Pères Blancs) et sa production oléicole (variété Chétoui).",
    "La région est vallonnée et riche en vestiges, avec l'exceptionnel site de Dougga classé UNESCO.",
    "On y trouve aussi de superbes ouvrages d'art, viaducs, et le plus grand barrage du pays sur la Medjerda.",
  ],
  highlights: [
    { title: "Testour", text: "Ville d'origine maure, grande mosquée du 17e siècle, festival international de malouf." },
    { title: "Dougga", text: "Site archéologique romain majeur classé UNESCO, en pleine nature au cœur des oliviers." },
  ],
  facilities: [
    {
      name: "Centre de Camping et de Vacances Zoueraa",
      type: "CCV",
      description:
        "Site en bord de mer avec plage, à la lisière de la forêt de chênes-lièges de Nefza, riche de sa faune et flore.",
      services: [
        "Hébergement: 50 lits sous tentes",
        "Petit déjeuner",
        "Déjeuner",
        "Pique-nique",
        "Dîner",
        "Parking",
      ],
      capacity: "50 lits",
      address: "Ouechtéta, Béja 9000",
      phone: "+216 97 218 046",
      activitiesSports: ["Randonnée", "Natation", "Kayak (barrage Sidi Barrak)"],
      activitiesCulture: ["Nefza : Festival des produits de la forêt (printemps)"],
    },
    { name: "CJ Béja", type: "CJ" },
  ],
  logistics: {
    access: [
      { label: "Tunis → Béja", value: "116 km" },
      { label: "Béja → Nefza", value: "38 km" },
    ],
  },
};


