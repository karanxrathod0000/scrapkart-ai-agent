export interface ScrapPreset {
  id: string;
  name: string;
  category: string;
  description: string;
  rateLabel: string;
  weightLabel: string;
  imageUrl: string; // display thumbnail
  base64: string; // small valid base64 image for Gemini
}

export const scrapPresets: ScrapPreset[] = [
  {
    id: "preset_cardboard",
    name: "Shipping Cardboard",
    category: "cardboard",
    description: "Bundled corrugated cardboard boxes from shipping parcels.",
    rateLabel: "₹14.50 / kg",
    weightLabel: "~12.5 kg",
    imageUrl: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?w=300&auto=format&fit=crop&q=60",
    // 1x1 transparent/light gray placeholder png for clean visual API transfer
    base64: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
  },
  {
    id: "preset_plastic",
    name: "PET Water Bottles",
    category: "plastic",
    description: "Crushed transparent PET drinking water and soda bottles.",
    rateLabel: "₹18.00 / kg",
    weightLabel: "~6.8 kg",
    imageUrl: "https://images.unsplash.com/photo-1526613098276-29f5509e80fc?w=300&auto=format&fit=crop&q=60",
    base64: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
  },
  {
    id: "preset_ewaste",
    name: "Computer Boards & Adapters",
    category: "e_waste",
    description: "Assorted legacy printed circuit boards and charging adapters.",
    rateLabel: "₹85.00 / kg",
    weightLabel: "~3.5 kg",
    imageUrl: "https://images.unsplash.com/photo-1591405351990-4726e331f141?w=300&auto=format&fit=crop&q=60",
    base64: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
  },
  {
    id: "preset_metal",
    name: "Iron Pipe Scrap",
    category: "metal",
    description: "Assorted structural metal fittings and pipe scrap cuts.",
    rateLabel: "₹32.00 / kg",
    weightLabel: "~18.0 kg",
    imageUrl: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=300&auto=format&fit=crop&q=60",
    base64: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
  }
];
