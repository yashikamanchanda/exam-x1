import ProgressRing from "./ProgressRing.jsx";
import ReviewItem from "./ReviewItem.jsx";
import { POINTS_PER_CORRECT } from "../data/questions.js";

// Result and analysis page: score, pass or fail, breakdown and answer review

function Result({ quiz, answers, result, timedOut, onRetry, onChooseAnother, onDashboard }) {
  return (
    <section className="result-page">
      <div className="card result-card">
        <ProgressRing
          percent={result.percentage}
          size={168}
          stroke={14}
          color={result.passed ? "var(--primary)" : "var(--accent)"}
        >
          <span className="ring-percent">{result.percentage}%</span>
          <span className="ring-caption">score</span>
        </ProgressRing>

        <div className="result-info">
          <p className="muted">{quiz.title}</p>
          <h1 className="result-score">
            {result.correct} out of {result.total} correct
          </h1>

          <p className={result.passed ? "result-status pass" : "result-status fail"}>
            {result.passed
              ? "You passed. Well done."
              : "Not a pass yet. Review the answers below and try again."}
          </p>

          <p className="points-earned">+{result.correct * POINTS_PER_CORRECT} points earned</p>

          {timedOut && <p className="muted small">The timer ran out, so your answers were submitted.</p>}

          <dl className="stats">
            <div className="stat">
              <dt>Correct</dt>
              <dd className="text-good">{result.correct}</dd>
            </div>
            <div className="stat">
              <dt>Wrong</dt>
              <dd className="text-revise">{result.wrong}</dd>
            </div>
            <div className="stat">
              <dt>Not answered</dt>
              <dd>{result.skipped}</dd>
            </div>
          </dl>

          <div className="btn-row">
            <button className="btn btn-primary" onClick={onRetry}>
              Retake quiz
            </button>
            <button className="btn" onClick={onChooseAnother}>
              Choose another quiz
            </button>
            <button className="btn" onClick={onDashboard}>
              View dashboard
            </button>
          </div>
        </div>
      </div>

      <h2>Review your answers</h2>
      <div className="review-list">
        {quiz.questions.map((question, index) => (
          <ReviewItem
            key={question.id}
            number={index + 1}
            question={question}
            userAnswer={answers[index]}
          />
        ))}
      </div>
    </section>
  );
}

export default Result;
