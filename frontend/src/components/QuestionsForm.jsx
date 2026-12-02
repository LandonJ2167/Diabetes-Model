import { useState } from "react";
import { isVisible, effectiveAnswers } from "./visibility";
import NumericQuestion from "./NumericQuestion";
import NumericUnitQuestion from "./NumericUnitQuestion";
import MultiselectQuestion from "./MultiselectQuestion";

const QUESTION_COMPONENTS = {
  numeric: NumericQuestion,
  numeric_unit: NumericUnitQuestion,
  multiselect: MultiselectQuestion,
};



export default function QuestionsForm({
  questions,
  initialAnswers = {},
  onSubmit,
  onBack, // omit on the first section to hide the Back button
  submitLabel = "Next",
}) {
  const [answers, setAnswers] = useState(initialAnswers);

  const setAnswer = (id, value) =>
    setAnswers((prev) => ({ ...prev, [id]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(answers);
  };
  const live = effectiveAnswers(questions, answers);

  return (
    <form onSubmit={handleSubmit}>
      {questions.filter((q) => isVisible(q, live)).map((q) => {
        const Component = QUESTION_COMPONENTS[q.qtype];
        if (!Component) {
          console.warn(`Unknown qtype "${q.qtype}" for question ${q.id}`);
          return null;
        }
        return (
          <div className="question" key={q.id}>
            <Component question={q} answers={answers} setAnswer={setAnswer} />
          </div>
        );
      })}
      <div className="form-actions">
        {onBack && (
          <button type="button" onClick={() => onBack(answers)}>
            Back
          </button>
        )}
        <button type="submit">{submitLabel}</button>
      </div>
    </form>
  );
}
