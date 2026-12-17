// One question in the answer review list

function ReviewItem({ number, question, userAnswer }) {
  const correctText = question.options[question.correctAnswer];

  // Work out which of the three cases this is
  let status = "skipped";
  if (userAnswer === question.correctAnswer) {
    status = "correct";
  } else if (userAnswer !== null) {
    status = "wrong";
  }

  const statusText = {
    correct: "Correct",
    wrong: "Wrong",
    skipped: "Not answered",
  };

  return (
    <article className={"review-item " + status}>
      <div className="review-head">
        <p className="review-question">
          {number}. {question.question}
        </p>
        <span className={"badge " + status}>{statusText[status]}</span>
      </div>

      {userAnswer !== null && (
        <p>
          Your answer: <strong>{question.options[userAnswer]}</strong>
        </p>
      )}

      {status !== "correct" && (
        <p>
          Correct answer: <strong>{correctText}</strong>
        </p>
      )}
    </article>
  );
}

export default ReviewItem;
