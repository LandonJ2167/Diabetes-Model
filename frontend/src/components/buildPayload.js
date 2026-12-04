import { effectiveAnswers } from "./visibility";
import { FIELD_TRANSFORMS, DERIVED, DROP } from "./transforms";

const toNumber = (v) => (v === undefined || v === "" ? null : Number(v));

export function buildPayload(sections, allAnswers) {
  // Step 0: flatten raw answers (hidden questions are stripped, so they become null)
  const raw = {};
  for (const { name, questions } of sections) {
    const a = effectiveAnswers(questions, allAnswers[name] ?? {});
    for (const q of questions) {
      switch (q.qtype) {
        case "numeric":
          raw[q.id] = toNumber(a[q.id]);
          break;
        case "numeric_unit":
          raw[q.id + "Q"] = toNumber(a[q.id + "Q"]);
          raw[q.id + "U"] = a[q.id + "U"] || null;
          break;
        case "multiselect":
          raw[q.id] = a[q.id] ?? null;
          break;
      }
    }
  }

  // Step 1: per-field recalculation / reclassification
  const payload = {};
  for (const [key, value] of Object.entries(raw)) {
    const fn = FIELD_TRANSFORMS[key];
    payload[key] = fn ? fn(value, raw) : value;
  }

  // Step 2: derived features
  for (const derive of DERIVED) Object.assign(payload, derive(payload, raw));

  // Step 3: drop what the model shouldn't see
  for (const key of DROP) delete payload[key];

  return payload;
}
