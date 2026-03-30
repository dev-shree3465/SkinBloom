import { CLINICAL_MATRIX, CLINICAL_CLASSES } from './clinicalMatrix';
import { classifyIngredient } from './ingredientClassifier';
import { decideNormalStatus, decideOilyStatus, decideDryStatus, decideComboStatus } from './decisionLogic';
import processedIngredients from '../../data/processed_ingredients.json';

// 3. THE MASTER ENGINE (Ages & Conditions)
export const getLiveStatus = (product, skinProfile) => {
  if (!product) return { status: "None", reasons: ["No product data"] };

  const ingredients = product.ingredients || [];
  const userAge = Number(skinProfile?.age) || 0;
  const conditions = skinProfile?.conditions || {};
  const userType = (skinProfile?.type || "normal").toLowerCase();
  const isWashOff = product.applicationType === "WASH_OFF";
  const activeStates = [];

  // Age Modes Check
  if (userAge <= 12) activeStates.push("ultra-safe");
  else if (userAge <= 24) activeStates.push("balancing-mode");
  else if (userAge <= 39) activeStates.push("prevention-mode");
  else activeStates.push("repair-mode");

  if (userType) activeStates.push(userType);

  // 8 Conditions Mapping
  const conditionKeys = ["sensitive", "acneprone", "damagedbarrier", "eczema", "dehydrated", "rosacea", "fungalacne", "hyperpigmentation"];
  conditionKeys.forEach(key => {
    if (conditions[key] || conditions[`is${key.charAt(0).toUpperCase() + key.slice(1)}`]) activeStates.push(key);
  });

  const forbiddenClasses = new Set();
  activeStates.forEach(state => CLINICAL_MATRIX[state]?.forEach(cls => forbiddenClasses.add(cls)));

  const violations = new Set();
  let washOffWarnings = false;

  ingredients.forEach(ingName => {
    const lowerIng = ingName.toLowerCase().trim();

    const dbEntry = processedIngredients.find(item =>
      item.Ingredient?.toLowerCase() === lowerIng
    );

    const ingredientClass = classifyIngredient(dbEntry, lowerIng);

    if (ingredientClass) {
      const isHighIrritant = ["SURFACTANT", "VOLATILE_SOLVENT", "KERATOLYTIC"].includes(ingredientClass);

      if (isHighIrritant || forbiddenClasses.has(ingredientClass)) {
        violations.add(ingredientClass);
      }
      if (isWashOff && isHighIrritant) washOffWarnings = true;
    }
  });

  const uniqueViolationKeys = Array.from(violations);
  const violationCount = uniqueViolationKeys.length;

  // 1. Severe Medical Conditions (Eczema, Rosacea, Damaged Barrier)
  const hasSevereCondition = ["eczema", "rosacea", "damagedbarrier"].some(c => activeStates.includes(c));

  if (hasSevereCondition) {
    if (!isWashOff && uniqueViolationKeys.some(k => ["KERATOLYTIC", "VOLATILE_SOLVENT", "SURFACTANT"].includes(k))) {
      return { status: "RED", reasons: ["Medical Safety Block"], applicationType: "LEAVE_ON" };
    }

    if (isWashOff && uniqueViolationKeys.includes("SURFACTANT") && !uniqueViolationKeys.includes("KERATOLYTIC")) {
      return {
        status: "YELLOW",
        reasons: ["Wash quickly < 60s", "Barrier Caution"],
        applicationType: "WASH_OFF"
      };
    }

    if (isWashOff && uniqueViolationKeys.includes("KERATOLYTIC")) {
      return { status: "RED", reasons: ["Extreme Irritation Risk"], applicationType: "WASH_OFF" };
    }
  }

  // 2. NORMAL EXECUTION (If no severe condition override triggered)
  let finalStatus = "GREEN";
  switch (userType) {
    case 'oily': finalStatus = decideOilyStatus(violationCount, uniqueViolationKeys, isWashOff); break;
    case 'dry': finalStatus = decideDryStatus(violationCount, uniqueViolationKeys, isWashOff); break;
    case 'combination': finalStatus = decideComboStatus(violationCount, uniqueViolationKeys, isWashOff); break;
    default: finalStatus = decideNormalStatus(violationCount, uniqueViolationKeys, isWashOff);
  }

  return {
    status: finalStatus,
    reasons: uniqueViolationKeys.length > 0
      ? uniqueViolationKeys.map(key => CLINICAL_CLASSES[key]).slice(0, 2)
      : (washOffWarnings ? ["Safe if washed < 60s"] : ["Clinically compatible"]),
    applicationType: isWashOff ? "WASH_OFF" : "LEAVE_ON"
  };
};