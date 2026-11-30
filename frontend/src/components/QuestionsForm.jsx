import { useState } from "react";
import NumericQuestion from "./NumericQuestion";
import NumericUnitQuestion from "./NumericUnitQuestion";
import MultiselectQuestion from "./MultiselectQuestion";

const QUESTION_COMPONENTS = {
  numeric: NumericQuestion,
  numeric_unit: NumericUnitQuestion,
  multiselect: MultiselectQuestion,
};

export default function QuestionsForm({ questions, initialAnswers = {}, onSubmit }) {
  const [answers, setAnswers] = useState(initialAnswers);

  const setAnswer = (id, value) =>
    setAnswers((prev) => ({ ...prev, [id]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(answers);
  };

  return (
    <form onSubmit={handleSubmit}>
      {questions.map((q) => {
        const Component = QUESTION_COMPONENTS[q.qtype];
        if (!Component) {
          console.warn(`Unknown qtype "${q.qtype}" for question ${q.id}`);
          return null;
        }
        return (
          <Component
            key={q.id}
            question={q}
            answers={answers}
            setAnswer={setAnswer}
          />
        );
      })}
      <button type="submit">Next</button>
    </form>
  );
}