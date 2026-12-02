// Walks questions in order, discarding answers to hidden ones so that
// chains (C depends on B, B depends on A) resolve correctly.
export function effectiveAnswers(questions, answers) {
  const clean = { ...answers };
  for (const q of questions) {
    if (isVisible(q, clean)) continue;
    delete clean[q.id];
    delete clean[q.id + "Q"];
    delete clean[q.id + "U"];
  }
  return clean;
}

const toNum = (v) =>
  v === undefined || v === null || v === "" ? null : Number(v);

// A blank or non-numeric answer fails every numeric comparison.
const OPS = {
  oneOf: (a, v) => v.includes(a), // choice codes (as before)
  eq: (a, v) => toNum(a) !== null && toNum(a) === v,
  lt: (a, v) => toNum(a) !== null && toNum(a) < v,
  lte: (a, v) => toNum(a) !== null && toNum(a) <= v,
  gt: (a, v) => toNum(a) !== null && toNum(a) > v,
  gte: (a, v) => toNum(a) !== null && toNum(a) >= v,
};

const test = (cond, answers) => {
  if (cond.anyOf) return cond.anyOf.some((c) => test(c, answers));
  if (cond.allOf) return cond.allOf.every((c) => test(c, answers));

  const ops = Object.keys(OPS).filter((op) => op in cond);
  if (ops.length === 0) {
    console.warn("showIf condition has no operator:", cond);
    return true;
  }
  const a = answers[cond.id];
  return ops.every((op) => OPS[op](a, cond[op])); // several operators on one condition are ANDed
};

export const isVisible = (q, answers) => !q.showIf || test(q.showIf, answers);

// effectiveAnswers is unchanged
