// 1. INGREDIENT CLASSIFIER
export const classifyIngredient = (dbEntry, lowerName) => {
  const type = (dbEntry?.Type || "").toLowerCase();
  const purpose = (dbEntry?.Purpose || "").toLowerCase();
  const name = lowerName.toLowerCase().trim();
  const combinedData = `${name} ${type} ${purpose}`;

  const isSafeAcid = ['stearic acid', 'fatty acid', 'hyaluronic acid', 'amino acid', 'citric acid', 'lauric acid', 'palmitic acid', 'oleic acid'].some(k => name.includes(k));
  const isSafeAlcohol = ['cetearyl alcohol', 'stearyl alcohol', 'behenyl alcohol', 'cetyl alcohol', 'myristyl alcohol'].some(k => name.includes(k));

  const checks = {
    VOLATILE_SOLVENT: isSafeAlcohol ? [] : ['alcohol', 'isopropyl', 'ethanol', 'denat', 'solvent'],
    OCCLUSIVE: ['oil', 'butter', 'occlusive', 'wax', 'petrolatum', 'mineral oil', 'paraffin', 'coconut'],
    KERATOLYTIC: isSafeAcid ? [] : ['exfoliate', 'acid', 'retin', 'salicyl', 'peel', 'glycolic', 'lactic', 'tretinoin', 'adapalene'],
    SYNTHETIC_ALLERGEN: ['fragrance', 'parfum', 'colorant', 'dye', 'limonene', 'linalool', 'eugenol'],
    PHOTO_SENSITIZER: ['uv filter', 'benzophenone', 'octocrylene', 'oxybenzone', 'avobenzone', 'methoxycinnamate', 'homosalate'],
    SURFACTANT: ['surfactant', 'sulfate', 'sodium lauryl', 'glucoside', 'betaine', 'soap', 'cleansing agent'],
    SYSTEMIC_CHALLENGE: ['paraben', 'formaldehyde', 'methylisothiazolinone', 'bht', 'bha']
  };

  for (const [group, keywords] of Object.entries(checks)) {
    if (keywords.some(k => combinedData.includes(k))) return group;
  }
  return null;
};