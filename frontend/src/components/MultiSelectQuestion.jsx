export default function MultiselectQuestion({ question, answers, setAnswer }) {
  const selected = answers[question.id] ?? null;

  return (
    <fieldset>
      <legend>{question.question}</legend>
      {question.answers.map((label, i) => {
        const code = i + 1; // 1, 2, 3, ...
        return (
          <label key={code} style={{ display: "block" }}>
            <input
              type="radio"
              name={question.id}
              value={code}
              checked={selected === code}
              onChange={() => setAnswer(question.id, code)}
            />
            {label}
          </label>
        );
      })}
    </fieldset>
  );
}