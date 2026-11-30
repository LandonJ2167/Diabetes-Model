export default function NumericQuestion({ question, answers, setAnswer }) {
  return (
    <fieldset>
      <legend>{question.question}</legend>
      <input
        type="number"
        min="0"
        value={answers[question.id] ?? ""}
        onChange={(e) => setAnswer(question.id, e.target.value)}
      />
    </fieldset>
  );
}