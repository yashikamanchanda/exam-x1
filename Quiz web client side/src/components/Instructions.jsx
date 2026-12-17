import { PASS_PERCENTAGE, POINTS_PER_CORRECT, getCategory } from "../data/questions.js";
import { formatDuration } from "../utils.js";

// Exam instructions page: duration, number of questions, marking scheme and rules

function Instructions({ quiz, onBack, onStart }) {
  const total = quiz.questions.length;
  const marksToPass = Math.ceil((total * PASS_PERCENTAGE) / 100);
  const category = getCategory(quiz.category);

  return (
    <section className="card instructions">
      <div className="instructions-head">
        <span className="quiz-icon big" aria-hidden="true">
          {quiz.icon}
        </span>
        <div>
          <p className="card-category">
            {category ? category.name : ""}, {quiz.difficulty}
          </p>
          <h1>{quiz.title}</h1>
          <p className="muted">Read these instructions, then start when you are ready.</p>
        </div>
      </div>

      {/* Key facts about the exam */}
      <dl className="exam-facts">
        <div>
          <dt>Exam duration</dt>
          <dd>{formatDuration(quiz.timeLimit)}</dd>
        </div>
        <div>
          <dt>Questions</dt>
          <dd>{total}</dd>
        </div>
        <div>
          <dt>Pass mark</dt>
          <dd>
            {marksToPass} of {total}
          </dd>
        </div>
      </dl>

      <h2>Marking scheme</h2>
      <ul className="rules">
        <li>Each correct answer gives 1 mark and {POINTS_PER_CORRECT} points.</li>
        <li>Wrong or skipped answers give 0 marks. There is no negative marking.</li>
        <li>You pass with {PASS_PERCENTAGE}% or more.</li>
      </ul>

      <h2>Rules and guidelines</h2>
      <ul className="rules">
        <li>Each question has one correct answer.</li>
        <li>Use Next, Previous or the numbered buttons to move between questions.</li>
        <li>You can change your answers any time before you submit.</li>
        <li>Not sure about a question? Press Mark for review and come back to it later.</li>
        <li>Before submitting you will see a review page and then a confirmation page.</li>
        <li>When the timer reaches zero, your answers are submitted automatically.</li>
        <li>Do not refresh the page during the exam, or your answers will be lost.</li>
      </ul>

      <div className="btn-row">
        <button className="btn" onClick={onBack}>
          Back to subjects
        </button>
        <button className="btn btn-primary" onClick={onStart}>
          Start exam
        </button>
      </div>
    </section>
  );
}

export default Instructions;
