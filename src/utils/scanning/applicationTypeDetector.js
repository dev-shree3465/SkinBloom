const SURFACTANT_MARKERS = [
  'sulfate', 'betaine', 'glucoside', 'isethionate', 'sarcosinate',
  'taurate', 'sulfosuccinate', 'potassium cocoate', 'sodium palmate',
  'saponified', 'cleansing agent', 'soap', 'coco-betaine'
];

export const washOffKeywords = [
  'cleanser', 'wash', 'soap', 'shampoo', 'facewash', 'foam', 'foaming', 'bar',
  'cleansing oil', 'cleansing balm', 'cleansing milk', 'micellar', 'mousse',
  'mask', 'scrub', 'peeling', 'peel', 'exfoliator', 'exfoliating', 'rinse', 'polish',
  'clay', 'mud', 'charcoal', 'gommage', 'enzyme powder',
  'nettoyant', 'detergente', 'syndet', 'detersione', 'purifying', 'clarifying',
  'ubtan', 'snana', 'churna', 'cleansing water', 'deep clean', 'detox'
];

export const leaveOnKeywords = [
  'moisturizer', 'cream', 'lotion', 'gel-cream', 'sorbet', 'balm', 'butter', 'milk',
  'barrier cream', 'salve', 'moisturising', 'hydrator', 'moisturiser',
  'serum', 'essence', 'ampoule', 'concentrate', 'booster', 'treatment', 'elixir',
  'active', 'spot corrector', 'acne gel', 'ointment', 'solution', 'fluid',
  'suspension', 'therapy', 'night repair', 'recovery complex',
  'sunscreen', 'spf', 'uv protector', 'sunblock', 'day cream', 'night cream',
  'sun shield', 'photo-protection', 'after-sun', 'broad spectrum',
  'oil', 'face oil', 'facial oil', 'sleeping mask', 'overnight', 'leave-on',
  'skin food', 'pressed serum', 'toner', 'mist', 'toning water', 'spray', 'tonic',
  'skin refiner', 'softener', 'essence water', 'facial spray'
];

export const hybridKeywords = [
  'gel', 'oil', 'balm', 'milk', 'emulsion', 'water', 'cream',
  'peel', 'exfoliant', 'vitamin c', 'mask', 'retinol', 'acid',
  'purifying', 'clarifying', 'soothing', 'hydrating', 'brightening'
];

/**
 * CORE LOGIC ENGINE
 * 1. Priority: Hybrid + Surfactant Check
 * 2. Fallback: Keyword Search
 * 3. Default: LEAVE_ON
 */
export const detectApplicationType = (productName = "", ingredients = []) => {
  const nameLower = productName.toLowerCase();
  const ingredientsLower = ingredients.map(i => i.toLowerCase());

  // --- STEP 1: HYBRID CHECK (Priority) ---
  const isHybrid = hybridKeywords.some(key => nameLower.includes(key));

  if (isHybrid) {
    const hasSurfactants = ingredientsLower.some(ing =>
      SURFACTANT_MARKERS.some(marker => ing.includes(marker))
    );

    // Scientifically: Hybrid Name + Soapy Ingredient = Wash Off
    if (hasSurfactants) return "WASH_OFF";

    // Check if the name specifically has a wash-off indicator like "Cleansing Gel"
    const hasWashIndicator = washOffKeywords.some(key => nameLower.includes(key));
    if (hasWashIndicator) return "WASH_OFF";

    // If no surfactants and no "wash" keywords, it's a treatment (Leave-on)
    return "LEAVE_ON";
  }

  // --- STEP 2: KEYWORD FALLBACK ---
  if (washOffKeywords.some(key => nameLower.includes(key))) {
    return "WASH_OFF";
  }

  if (leaveOnKeywords.some(key => nameLower.includes(key))) {
    return "LEAVE_ON";
  }

  // --- STEP 3: SAFETY DEFAULT ---
  return "LEAVE_ON";
};