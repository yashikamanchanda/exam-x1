// Grid of numbered bubbles, like the palette in an online exam.
// Click one to jump to that question.
// Answered questions are filled in, marked ones are amber, the current one has a ring.

function QuestionPalette({ answers, marked, currentIndex, onJump }) {
  const answeredCount = answers.filter((answer) => answer !== null).length;
  const percent = Math.round((answeredCount / answers.length) * 100);

  return (
    <div className="palette-box">
      <div className="palette-head">
        <h2 className="palette-title">Questions</h2>
        <span className="palette-count">
          {answeredCount} of {answers.length} answered
        </span>
      </div>

      {/* Thin bar that grows as more questions are answered */}
      <div
        className="answered-bar"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Questions answered"
      >
        <div className="answered-fill" style={{ width: percent + "%" }} />
      </div>

      <div className="palette">
        {answers.map((answer, index) => {
          let className = "palette-btn";
          if (answer !== null) className += " answered";
          if (marked[index]) className += " marked";
          if (index === currentIndex) className += " current";

          return (
            <button
              key={index}
              className={className}
              onClick={() => onJump(index)}
              aria-label={
                "Question " +
                (index + 1) +
                (answer !== null ? ", answered" : ", not answered") +
                (marked[index] ? ", marked for review" : "")
              }
              aria-current={index === currentIndex ? "step" : undefined}
            >
              {index + 1}
            </button>
          );
        })}
      </div>

      <ul className="palette-legend">
        <li>
          <span className="legend-dot answered" aria-hidden="true" /> Answered
        </li>
        <li>
          <span className="legend-dot" aria-hidden="true" /> Not answered
        </li>
        <li>
          <span className="legend-dot marked" aria-hidden="true" /> Marked for review
        </li>
      </ul>
    </div>
  );
}

export default QuestionPalette;
