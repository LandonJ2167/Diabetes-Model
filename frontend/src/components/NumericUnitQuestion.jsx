export default function NumericUnitQuestion({ question, answers, setAnswer }) {
  const qId = question.id + "Q";
  const uId = question.id + "U";

  return (
    <fieldset>
      <legend>{question.question}</legend>
      <input
        type="number"
        min="0"
        value={answers[qId] ?? ""}
        onChange={(e) => setAnswer(qId, e.target.value)}
      />
      <select
        value={answers[uId] ?? ""}
        onChange={(e) => setAnswer(uId, e.target.value)}
      >
        <option value="" disabled>Select…</option>
        {question.answers.map((unit) => (
          <option key={unit} value={unit[0]}>{unit}</option>
        ))}
      </select>
    </fieldset>
  );
}