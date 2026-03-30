// 2. MASTER DECISION LOGIC (All 4 Skin Types)

// 2. NORMAL SKIN LOGIC - Focus: Maintaining balance.
export const decideNormalStatus = (count, list, isWashOff) => {
  if (count >= 2) return "RED";
  if (count === 1) {
    if (!isWashOff && (list.includes("KERATOLYTIC") || list.includes("VOLATILE_SOLVENT"))) return "RED";
    return "YELLOW";
  }
  return "GREEN";
};

// 2. OILY SKIN LOGIC - Focus: Preventing pore-clogging (Comedogenicity) while allowing necessary hydration.
export const decideOilyStatus = (count, list, isWashOff) => {
  // Rule: Occlusives in Wash-off products (Cleansers/Face Wash) are harmless.
  if (isWashOff) {
    return (count >= 2) ? "RED" : "GREEN";
  }

  // Rule: Volatile Solvents (Drying Alcohols) in Leave-on products are a strict RED.
  if (list.includes("VOLATILE_SOLVENT")) {
    return "RED";
  }

  // Rule: Heavy Occlusives in Leave-on products. 
  // If only 1 is present, it is YELLOW (Caution); 2 or more is RED.
  if (list.includes("OCCLUSIVE")) {
    return (count >= 2) ? "RED" : "YELLOW";
  }

  // General threshold for multiple ingredient violations.
  return (count >= 2) ? "RED" : "GREEN";
};

// 3. DRY SKIN LOGIC - Focus: Protecting the skin barrier and preventing moisture loss.
export const decideDryStatus = (count, list, isWashOff) => {
  // Rule: Volatile Solvents (Drying Alcohols) are always RED for dry skin.
  if (list.includes("VOLATILE_SOLVENT")) {
    return "RED";
  }

  // Rule: Surfactants in Wash-off products are YELLOW (Caution).
  // In Leave-on products, they are RED because they disrupt the barrier.
  if (isWashOff && list.includes("SURFACTANT")) {
    return "YELLOW";
  }

  if (!isWashOff && list.includes("SURFACTANT")) {
    return "RED";
  }

  // Rule: Dry skin is fragile; any single violation (Allergens/Actives) triggers RED.
  return (count >= 1) ? "RED" : "GREEN";
};

// 4. COMBINATION SKIN LOGIC- Focus: Balancing the oily T-zone and dry cheeks.
export const decideComboStatus = (count, list, isWashOff) => {
  if (!isWashOff && (list.includes("OCCLUSIVE") || list.includes("VOLATILE_SOLVENT"))) return "RED";
  if (count >= 2) return "RED";
  return (count === 1) ? "YELLOW" : "GREEN";
};