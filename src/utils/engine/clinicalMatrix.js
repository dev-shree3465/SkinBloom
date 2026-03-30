export const CLINICAL_CLASSES = {
  SURFACTANT: "Surfactants (Barrier Disruptors)",
  KERATOLYTIC: "Keratolytics (Exfoliating Actives)",
  OCCLUSIVE: "Occlusives (Pore-Blocking Lipids)",
  VOLATILE_SOLVENT: "Volatile Solvents (Drying Agents)",
  PHOTO_SENSITIZER: "Photo-Sensitizers (UV-Reactive)",
  SYNTHETIC_ALLERGEN: "Synthetic Allergens (Fragrance/Dyes)",
  BIOGENIC_ACTIVE: "Biogenic Actives (Potent Peptides)",
  SYSTEMIC_CHALLENGE: "Systemic Challenges (Preservatives)"
};

export const CLINICAL_MATRIX = {
  // AGE
  "ultra-safe": ["KERATOLYTIC", "BIOGENIC_ACTIVE", "SYSTEMIC_CHALLENGE", "VOLATILE_SOLVENT"],
  "balancing-mode": ["OCCLUSIVE"],
  "prevention-mode": [],
  "repair-mode": [],

  // CONDITIONS
  "sensitive": ["SYNTHETIC_ALLERGEN", "SURFACTANT", "VOLATILE_SOLVENT"],
  "damagedbarrier": ["VOLATILE_SOLVENT", "SURFACTANT", "KERATOLYTIC"],
  "acneprone": ["OCCLUSIVE"],
  "fungalacne": ["OCCLUSIVE"],
  "eczema": ["VOLATILE_SOLVENT", "SURFACTANT", "SYNTHETIC_ALLERGEN"],
  "rosacea": ["VOLATILE_SOLVENT", "KERATOLYTIC", "SYNTHETIC_ALLERGEN"],
  "dehydrated": ["VOLATILE_SOLVENT", "SURFACTANT"],
  "hyperpigmentation": ["PHOTO_SENSITIZER"],
  "dry": ["VOLATILE_SOLVENT"],
  "oily": ["OCCLUSIVE"]
};