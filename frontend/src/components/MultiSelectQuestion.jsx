export default function MultiselectQuestion({ question, answers, setAnswer }) {
  const selected = answers[question.id] ?? "";

  return (
    <fieldset>
      <legend>{question.question}</legend>
      {question.answers.map((option) => (
        <label key={option} style={{ display: "block" }}>
          <input
            type="radio"
            name={question.id}
            value={option}
            checked={selected === option}
            onChange={() => setAnswer(question.id, option)}
          />
          {option}
        </label>
      ))}
    </fieldset>
  );
}