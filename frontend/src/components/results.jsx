export default function Results({ result, onReview, onRestart }) {
  const { flagged } = result;

  return (
    <div>
      <h2>Your results</h2>

      {flagged ? (
        <p>
          Your answers are similar to those of people who reported a diabetes
          diagnosis. This doesn't mean you have diabetes, but it may be worth
          asking a doctor about a screening test.
        </p>
      ) : (
        <p>
          Your answers are not similar to the pattern we associate with a diabetes
          diagnosis. This doesn't rule it out. If you have symptoms or concerns,
          talk to a doctor.
        </p>
      )}

      <p style={{ fontSize: "0.85em" }}>
        This is an educational estimate from a statistical model, not a medical
        diagnosis.
      </p>

      <button onClick={onReview}>Review my answers</button>
      <button onClick={onRestart}>Start over</button>
    </div>
  );
}