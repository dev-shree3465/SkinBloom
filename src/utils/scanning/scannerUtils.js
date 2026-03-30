import { detectApplicationType as scientificDetector } from './applicationTypeDetector';
import { getLiveStatus } from '../engine/safetyEngine';

export const MOCK_PRODUCTS = [
  { name: "Hydrating Cleanser", ingredients: ["Water", "Glycerin", "Cetearyl Alcohol", "Sulfate", "Stearic Acid"] },
  { name: "Daily Sunscreen SPF 50", ingredients: ["Zinc Oxide", "Oxybenzone", "Water", "Silica", "Phenoxyethanol"] },
  { name: "Night Repair Serum", ingredients: ["Retinol", "Niacinamide", "Hyaluronic Acid", "Paraben", "Coconut Oil"] },
  { name: "Gentle Face Wash", ingredients: ["Water", "Coco-Betaine", "Glycerin", "Sodium Chloride", "Citrus"] },
  { name: "Soothing Moisturizer", ingredients: ["Aloe Vera", "Ceramides", "Methylisothiazolinone", "Isopropyl Myristate"] },
  { name: "Acne Control Gel", ingredients: ["Salicylic Acid", "Alcohol Denat", "Water", "Witch Hazel"] },
  { name: "Brightening Toner", ingredients: ["Vitamin C", "Glycolic Acid", "Ethanol", "Lemon Oil"] },
  { name: "Barrier Balm", ingredients: ["Petrolatum", "Lanolin", "Mineral Oil", "BHT", "Paraffin"] },
  { name: "Deep Sea Mask", ingredients: ["Kaolin Clay", "Algae Extract", "Lead", "Sea Salt", "Fragrance"] },
  { name: "Organic Face Oil", ingredients: ["Jojoba Oil", "Rosehip Oil", "Vitamin E", "Isopropyl Alcohol"] },
  { name: "Deep Cleansing Oil", ingredients: ["Mineral Oil", "PEG-20 Glyceryl Triisostearate", "Coco-Betaine"] },
  { name: "Luxury Rose Face Oil", ingredients: ["Jojoba Oil", "Rosehip Oil", "Vitamin E"] },
  { name: "Aloe Soothing Gel", ingredients: ["Aloe Vera", "Glycerin", "Water", "Carbomer"] },
  { name: "Active Charcoal Gel", ingredients: ["Water", "Charcoal", "Sodium Laureth Sulfate", "Glycerin"] },
  { name: "Daily Glow Peel", ingredients: ["Glycolic Acid", "Water", "Niacinamide"] },
  { name: "Herbal Peeling Scrub", ingredients: ["Walnut Shell", "Water", "Decyl Glucoside"] }
];

let productPool = [];

// This now calls scientific logic
export const detectApplicationType = (name, ingredients) => {
  return scientificDetector(name, ingredients);
};

export const extractExpiryFromText = (text = "") => {
  if (!text) return null;
  const datePattern = /(?:\d{4}-\d{2}-\d{2})|(?:\d{2}[/-]\d{2}[/-]\d{4})/;
  const match = text.match(datePattern);
  return match ? match[0] : null;
};

export const parseExpiryDate = (expiryStr) => {
  if (!expiryStr || expiryStr === "No Date") return null;
  const dateMatch = expiryStr.match(/(\d{4}-\d{2}-\d{2})|(\d{2}[/-]\d{2}[/-]\d{4})/);
  if (!dateMatch) return null;
  const date = new Date(dateMatch[0]);
  if (isNaN(date.getTime())) return null;
  date.setHours(0, 0, 0, 0);
  return date;
};

export const getDynamicExpiryLabel = (expiryDate) => {
  const exp = parseExpiryDate(expiryDate);
  if (!exp) return "No Expiry Date";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffTime = exp - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return `${expiryDate} (EXPIRED)`;
  if (diffDays === 0) return `${expiryDate} (Expires Today)`;
  return `${expiryDate} (${diffDays} day(s) left)`;
};

export const getRandomScannedProduct = () => {
  if (productPool.length === 0) {
    productPool = [...MOCK_PRODUCTS].sort(() => Math.random() - 0.5);
  }
  return productPool.pop();
};

export const getSafetyProfile = async (ingredients, skinProfile, dateStr, productName) => {
  const applicationType = detectApplicationType(productName, ingredients);
  const safety = getLiveStatus({ name: productName, ingredients, applicationType }, skinProfile);
  return { ...safety, expiryLabel: getDynamicExpiryLabel(dateStr) };
};