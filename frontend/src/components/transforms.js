// Wrap so every transform passes null (unanswered) straight through.
const skipNull = (fn) => (v, raw) => (v === null ? null : fn(v, raw));
const GUIDELINE = { base: 15960, perAdditional: 5680 };
const annualGuideline = (n) =>
  GUIDELINE.base + GUIDELINE.perAdditional * (n - 1);

// Reclassify: map specific codes to other codes, leave the rest alone.
export const recode = (map) => skipNull((v) => (v in map ? map[v] : v));

// ---------- 1. Per-field transforms: key -> (value, rawAnswers) => newValue ----------
export const FIELD_TRANSFORMS = {
  // 1–5 -> 5, 80+ -> 80, otherwise unchanged
  OCQ180: skipNull((v) => {
    if (v >= 1 && v <= 5) return 5;
    else if (v >= 80) return 80;
    else return Math.floor(v);
  }),

  ALQ130: skipNull((v) => {
    if (v >= 15) return 15;
  }),

  DID040: skipNull((v) => {
    if (v >= 80) return 80;
  }),

  // Example reclassification: collapse codes 3 and 4 into 2
  // OCD150: recode({ 3: 2, 4: 2 }),

  // Transforms can read other answers via the second argument:
  // SOMEQ: skipNull((v, raw) => (raw.OCD150 === 4 ? 0 : v)),
};

// ---------- 2. Derived features: (transformedPayload, rawAnswers) => { newKey: value } ----------
const PER_WEEK = { D: 7, W: 1, M: 12 / 52, Y: 1 / 52 }; // occurrences per week for "1 per <unit>"

const weeklyMinutes = (p, freqKey, minutesKey) => {
  const q = p[freqKey + "Q"];
  const u = p[freqKey + "U"];
  const mins = p[minutesKey];
  if (q === null || !u || mins === null) return null;
  return q * PER_WEEK[u] * mins;
};

export const DERIVED = [
  (p) => ({
    MOD_MIN_WEEK: weeklyMinutes(p, "PAD790", "PAD800"),
    VIG_MIN_WEEK: weeklyMinutes(p, "PAD810", "PAD820"),
  }),
  (p) => {
    const income = p.INCOME_BASE;
    const size = p.HOUSEHOLD_SIZE === null ? 0 : Math.floor(p.HOUSEHOLD_SIZE);

    // Missing income or an invalid household size: leave both unanswered
    if (income === null || size < 1) return { INDFMMPI: null, INDFMMPC: null };

    const g = annualGuideline(size);

    // Category from the unrounded ratio. Cross-multiplying avoids
    // floating-point surprises right at 1.30 and 1.85.
    const INDFMMPC =
      income * 100 <= 130 * g ? 1 : income * 100 <= 185 * g ? 2 : 3;

    // Index: ratio capped at 5, rounded to 2 decimals
    const INDFMMPI = Math.round(Math.min(income / g, 5) * 100) / 100;

    return { INDFMMPI, INDFMMPC };
  },
];

// ---------- 3. Raw fields to remove from the final payload ----------
export const DROP = [
  "INCOME_BASE",
  "HOUSEHOLD_SIZE",
  // "PAD790Q", "PAD790U", ...  (only if the model should see the derived value instead)
];
