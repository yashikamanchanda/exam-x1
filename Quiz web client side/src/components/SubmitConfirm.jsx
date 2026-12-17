import { formatTime } from "../utils.js";

// Exam submission confirmation page: the last step before the answers are submitted.
// Warns about unanswered and marked questions.

function SubmitConfirm({ answers, marked, timeLeft, onBack, onConfirm }) {
  const unanswered = answers.filter((answer) => answer === null).length;
  const markedCount = marked.filter((isMarked) => isMarked).length;

  return (
    <div className="card confirm-card">
      <h1 className="card-heading">Submit your exam?</h1>
      <p className="muted">After you submit, you cannot change your answers.</p>

      <ul className="rules">
        <li>
          Answered: <strong>{answers.length - unanswered}</strong> of {answers.length}
        </li>
        <li>
          Time left: <strong>{formatTime(timeLeft)}</strong>
        </li>
      </ul>

      {unanswered > 0 && (
        <p className="notice" role="alert">
          You have {unanswered} unanswered {unanswered === 1 ? "question" : "questions"}. They will
          get 0 marks.
        </p>
      )}

      {markedCount > 0 && (
        <p className="notice">
          {markedCount} {markedCount === 1 ? "question is" : "questions are"} still marked for
          review.
        </p>
      )}

      <div className="btn-row">
        <button className="btn" onClick={onBack}>
          No, go back to the exam
        </button>
        <button className="btn btn-primary" onClick={onConfirm}>
          Yes, submit now
        </button>
      </div>
    </div>
  );
}

export default SubmitConfirm;
