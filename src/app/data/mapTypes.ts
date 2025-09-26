export type Category = "Balnéaire" | "Forestier" | "Saharien";

export type MapPoint = {
  name: string;
  lat: number;
  lng: number;
  number: number;
  category: Category;
};

export const CATEGORY_COLOR: Record<Category, string> = {
  Balnéaire: "#00B4D8",
  Forestier: "#69C848",
  Saharien: "#F59E0B",
};


