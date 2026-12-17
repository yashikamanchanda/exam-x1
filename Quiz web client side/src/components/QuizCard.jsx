import { getCategory } from "../data/questions.js";
import { formatDuration, getBestScore } from "../utils.js";

// One quiz card: icon, level, title, details and a start button

// email is the logged-in student, used to show their best score (empty when logged out)
function QuizCard({ quiz, onSelect, email }) {
  const bestScore = getBestScore(quiz.title, email);
  const category = getCategory(quiz.category);

  return (
    <article className="card quiz-card">
      <div className="quiz-card-top">
        <span className="quiz-icon" aria-hidden="true">
          {quiz.icon}
        </span>
        {/* Class name becomes "level easy", "level medium" or "level hard" for the colour */}
        <span className={"level " + quiz.difficulty.toLowerCase()}>{quiz.difficulty}</span>
      </div>

      <p className="card-category">{category ? category.name : ""}</p>
      <h3 className="card-title">{quiz.title}</h3>
      <p className="muted">{quiz.description}</p>

      <ul className="quiz-meta">
        <li>{quiz.questions.length} questions</li>
        <li>{formatDuration(quiz.timeLimit)}</li>
        {bestScore !== null && <li className="best">Best {bestScore}%</li>}
      </ul>

      <button className="btn btn-primary card-action" onClick={onSelect}>
        {bestScore === null ? "Start this quiz" : "Try again"}
      </button>
    </article>
  );
}

export default QuizCard;
