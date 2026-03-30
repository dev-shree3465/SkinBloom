export const getAgeModeReasoning = (ageMode, displayAge) => {
  if (!ageMode) return "";

  const reasons = {
    "ULTRA_SAFE": `Since you are **${displayAge}**, your skin is still developing. We strictly block harsh acids and retinoids to prevent damage.`,
    "BALANCING": `At age **${displayAge}**, we focus on oil balance and prevention. We allow mild actives but keep the focus on protection.`,
    "PREVENTION": `At age **${displayAge}**, your skin is in its prime. We focus on maintaining elasticity and early prevention against sun damage.`,
    "REPAIR": `At age **${displayAge}**, your skin can handle high-performance repair. We prioritize recovery, deep hydration, and long-term health.`
  };

  const label = ageMode.label ? ageMode.label.toUpperCase() : "";
  const explanation = reasons[ageMode.id] || "";

  return `**${label}:** ${explanation}`;
};


export const getUnifiedReasoning = (answers = [], skinType = "Undetermined", conditions = {}) => {
  if (!answers || answers.length < 7) {
    return "Analyzing your answers to understand your skin's unique needs...";
  }

  const getVal = (index) => {
    const ans = answers[index];
    if (!ans) return "";
    return typeof ans === 'string' ? ans : (ans.label || "");
  };

  const middayFeel = getVal(0);
  const washingFeel = getVal(1);
  const breakouts = getVal(2);
  const pores = getVal(3);
  const sensitivity = getVal(4);
  const weather = getVal(5);
  const tissueTest = getVal(6);

  const poreDetail = pores.toLowerCase().includes("large") ? "visible pores" : "small pores";

  // SECTION 1: THE BASE (FOUNDATION)
  let observation1 = "";
  if (middayFeel.includes("Oily") || tissueTest.includes("whole tissue")) {
    observation1 = `Since your skin feels **${middayFeel.toLowerCase()}** and you have **${poreDetail}**, we have identified your base as **${skinType}**. This means your skin produces more **natural oils** than it needs.`;
  } else if (middayFeel.includes("Rough") || washingFeel.includes("Tight")) {
    observation1 = `Because your skin feels **${washingFeel.toLowerCase()}** after washing and your pores appear **${poreDetail}**, it shows that your skin lacks moisture, typical for **${skinType}** profiles.`;
  } else {
    observation1 = `Your skin feels **${middayFeel.toLowerCase()}** with **${poreDetail}**, suggesting your oil and moisture levels are **perfectly balanced** for a **${skinType}** type. Your skin manages its own hydration very effectively!`;
  }

  // SECTION 2: KEY OBSERVATIONS
  let observation2 = "";
  const activeConditions = Object.keys(conditions).filter(key => conditions[key]);

  if (activeConditions.length > 0) {
    observation2 = "\n**Key Observations:**\n";

    if (conditions.sensitive) {
      observation2 += `• **Sensitivity:** Since you mentioned your skin **${sensitivity.toLowerCase()}**, it shows your **protective shield** is easily disturbed.\n`;
    }
    if (conditions.damagedbarrier) {
      observation2 += `• **Damaged Barrier:** Because your skin **${sensitivity.toLowerCase()}** after using products, it means your **protective shield** is leaking moisture.\n`;
    }
    if (conditions.acneprone) {
      observation2 += `• **Acne-Prone:** Because of you experience breakouts or acne **${breakouts.toLowerCase()}**, your pores are likely trapping **excess oil** and bacteria.\n`;
    }
    if (conditions.dehydrated) {
      observation2 += `• **Dehydration:** Since your skin feels **${weather.toLowerCase()}** in cold weather, it shows your skin lacks **water**, making it feel thirsty.\n`;
    }
    if (conditions.rosacea) {
      observation2 += "• **Rosacea (Redness):** The persistent redness you feel suggests your skin needs **cooling care** to calm down heat and visible redness.\n";
    }
    if (conditions.eczema) {
      observation2 += "• **Eczema (Dry Patches):** Your skin struggles to hold moisture, leading to the **flaky and itchy patches** that need deep repair.\n";
    }
    if (conditions.fungalacne) {
      observation2 += "• **Fungal Acne:** Those small, itchy bumps are sensitive to specific oils; we will filter out ingredients that trigger them.\n";
    }
    if (conditions.hyperpigmentation) {
      observation2 += "• **Hyperpigmentation:** To treat your dark spots and uneven tone, we are prioritizing UV protection and brightening actives.\n";
    }
  } else {
    observation2 = "\n\n**Key Observations:**\n• **Healthy Balance:** Great news! Your skin's **protective shield** is strong, and you don't have major sensitivities. Our goal is to maintain this healthy glow.";
  }

  return `${observation1}${observation2}`;
};