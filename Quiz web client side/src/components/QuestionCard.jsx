import Option from "./Option.jsx";

// Shows one question and its answer options

const LETTERS = ["A", "B", "C", "D", "E", "F"];

function QuestionCard({ question, number, total, selected, onSelect }) {
  return (
    <fieldset className="card question-card">
      <legend className="question-count">
        <span className="question-number">Q{number}</span> of {total}
      </legend>

      <h2 className="question-text">{question.question}</h2>
      <p className="question-hint">Mark one answer.</p>

      <div className="options">
        {question.options.map((optionText, index) => (
          <Option
            key={index}
            letter={LETTERS[index]}
            text={optionText}
            name={"question-" + question.id}
            checked={selected === index}
            onChange={() => onSelect(index)}
          />
        ))}
      </div>
    </fieldset>
  );
}

export default QuestionCard;
