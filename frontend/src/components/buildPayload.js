const toNumber = (v) => (v === undefined || v === "" ? null : Number(v));

export function buildPayload(sections, allAnswers) {
  const payload = {};

  for (const { name, questions } of sections) {
    const a = allAnswers[name] ?? {};

    for (const q of questions) {
      switch (q.qtype) {
        case "numeric":
          payload[q.id] = toNumber(a[q.id]);
          break;
        case "numeric_unit":
          payload[q.id + "Q"] = toNumber(a[q.id + "Q"]);
          payload[q.id + "U"] = a[q.id + "U"] || null;
          break;
        case "multiselect": // single-choice, stored as a string
          payload[q.id] = a[q.id] ?? null;
          break;
      }
    }
  }
  return payload;
}
