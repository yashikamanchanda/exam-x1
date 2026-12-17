// Question review page, shown inside the exam before submitting.
// Lists every question as answered, not answered or marked for review.
// The answers are not checked here, so the student does not see right or wrong yet.

function ReviewAnswers({ questions, answers, marked, onOpenQuestion, onBack, onSubmit }) {
  let answeredCount = 0;
  let markedCount = 0;
  for (let i = 0; i < answers.length; i++) {
    if (answers[i] !== null) answeredCount++;
    if (marked[i]) markedCount++;
  }
  const notAnsweredCount = answers.length - answeredCount;

  return (
    <div className="card">
      <h1 className="card-heading">Review your answers</h1>
      <p className="muted">
        Check every question before you submit. Click a question to go back to it.
      </p>

      <dl className="stats review-counts">
        <div className="stat">
          <dt>Answered</dt>
          <dd className="text-good">{answeredCount}</dd>
        </div>
        <div className="stat">
          <dt>Not answered</dt>
          <dd>{notAnsweredCount}</dd>
        </div>
        <div className="stat">
          <dt>Marked for review</dt>
          <dd className="text-revise">{markedCount}</dd>
        </div>
      </dl>

      <ul className="check-list">
        {questions.map((question, index) => {
          // Pick the label and colour for this question
          let status = "Not answered";
          let className = "check-status";
          if (answers[index] !== null) {
            status = "Answered";
            className += " answered";
          }
          if (marked[index]) {
            status = status + ", marked for review";
            className += " marked";
          }

          return (
            <li key={question.id}>
              <button className="check-row" onClick={() => onOpenQuestion(index)}>
                <span className="check-number">Q{index + 1}</span>
                <span className="check-text">{question.question}</span>
                <span className={className}>{status}</span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="btn-row">
        <button className="btn" onClick={onBack}>
          Back to exam
        </button>
        <button className="btn btn-primary" onClick={onSubmit}>
          Submit exam
        </button>
      </div>
    </div>
  );
}

export default ReviewAnswers;
