import { useState } from "react";
import { categories } from "../data/questions.js";
import { getAllQuizzes } from "../storage.js";
import Option from "./Option.jsx";

// Practice mode: no timer and nothing is saved.
// After each answer the student sees straight away if it was right,
// and at the end they can retry only the questions they got wrong.

const LETTERS = ["A", "B", "C", "D", "E", "F"];

function Practice() {
  const [quiz, setQuiz] = useState(null);
  // The questions being practised now (all of them, or only the wrong ones on a retry)
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);
  const [apiLoading, setApiLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  function decodeHtml(value) {
    const element = document.createElement("textarea");
    element.innerHTML = value;
    return element.value;
  }

  async function loadExternalPractice() {
    setApiLoading(true);
    setApiError("");
    try {
      const response = await fetch("https://opentdb.com/api.php?amount=10&type=multiple", { signal: AbortSignal.timeout(10000) });
      if (!response.ok) throw new Error("Open Trivia Database is unavailable right now.");
      const payload = await response.json();
      if (payload.response_code !== 0 || !payload.results?.length) throw new Error("No external questions were returned. Try again later.");
      const externalQuestions = payload.results.map((item) => {
        const correct = decodeHtml(item.correct_answer);
        const options = [...item.incorrect_answers.map(decodeHtml), correct];
        for (let i = options.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [options[i], options[j]] = [options[j], options[i]];
        }
        return { question: decodeHtml(item.question), options, correctAnswer: options.indexOf(correct), explanation: "Correct answer: " + correct };
      });
      startPractice({ id: "opentdb", title: "Open Trivia · Mixed practice", category: "external" }, externalQuestions);
    } catch (error) {
      setApiError(error.message || "Could not load external questions. Check your connection.");
    } finally {
      setApiLoading(false);
    }
  }

  function startPractice(chosenQuiz, chosenQuestions) {
    setQuiz(chosenQuiz);
    setQuestions(chosenQuestions);
    setIndex(0);
    setAnswers(Array(chosenQuestions.length).fill(null));
    setFinished(false);
  }

  function chooseAnswer(optionIndex) {
    // Only the first click counts, so the student cannot change it after seeing the answer
    if (answers[index] !== null) return;
    const updated = [...answers];
    updated[index] = optionIndex;
    setAnswers(updated);
  }

  // ---------- Step 1: choose a quiz ----------
  if (quiz === null) {
    const allQuizzes = getAllQuizzes();
    return (
      <section>
        <div className="page-title">
          <h1>Practice mode</h1>
          <p className="muted">
            No timer and no pressure. Get instant feedback and retry questions you missed.
          </p>
        </div>
        <div className="card">
          <h2 className="card-heading">Explore external questions</h2>
          <p className="muted">Load a fresh mixed set from the Open Trivia Database.</p>
          <button className="btn btn-primary" disabled={apiLoading} onClick={loadExternalPractice}>{apiLoading ? "Loading questions…" : "Load 10 external questions"}</button>
          {apiError && <p className="form-error" role="alert">{apiError}</p>}
        </div>

        {categories.map((cat) => (
          <div key={cat.id} className="card">
            <h2 className="card-heading">{cat.name}</h2>
            <div className="practice-buttons">
              {allQuizzes
                .filter((item) => item.category === cat.id)
                .map((item) => (
                  <button key={item.id} className="chip-btn" onClick={() => startPractice(item, item.questions)}>
                    {item.title} ({item.questions.length} questions)
                  </button>
                ))}
            </div>
          </div>
        ))}
      </section>
    );
  }

  // ---------- Step 3: summary ----------
  if (finished) {
    const wrongQuestions = questions.filter((question, i) => answers[i] !== question.correctAnswer);
    const correctCount = questions.length - wrongQuestions.length;

    return (
      <section className="card narrow empty-state">
        <h1>Practice finished</h1>
        <p className="muted">{quiz.title}</p>
        <p className="result-score">
          {correctCount} out of {questions.length} correct
        </p>
        {wrongQuestions.length === 0 ? (
          <p className="form-success">All correct. Try a timed exam next.</p>
        ) : (
          <p>You got {wrongQuestions.length} wrong. Retry them until you get them all right.</p>
        )}

        <div className="btn-row">
          {wrongQuestions.length > 0 && (
            <button className="btn btn-primary" onClick={() => startPractice(quiz, wrongQuestions)}>
              Retry the {wrongQuestions.length} wrong {wrongQuestions.length === 1 ? "question" : "questions"}
            </button>
          )}
          <button className="btn" onClick={() => startPractice(quiz, quiz.questions)}>
            Start this quiz again
          </button>
          <button className="btn" onClick={() => setQuiz(null)}>
            Choose another quiz
          </button>
        </div>
      </section>
    );
  }

  // ---------- Step 2: answer one question at a time ----------
  const question = questions[index];
  const chosen = answers[index];
  const answered = chosen !== null;
  const isCorrect = chosen === question.correctAnswer;
  const isLast = index === questions.length - 1;

  return (
    <section className="practice">
      <div className="page-head page-title">
        <div>
          <p className="card-category">Practice mode</p>
          <h1>{quiz.title}</h1>
        </div>
        <button className="btn" onClick={() => setQuiz(null)}>
          Stop practice
        </button>
      </div>

      <fieldset className="card question-card">
        <legend className="question-count">
          <span className="question-number">Q{index + 1}</span> of {questions.length}
        </legend>

        <h2 className="question-text">{question.question}</h2>
        <p className="question-hint">Pick an answer to see if it is right.</p>

        <div className="options">
          {question.options.map((optionText, i) => {
            // After answering, colour the right option green and a wrong choice amber
            let status = "";
            if (answered && i === question.correctAnswer) status = "correct";
            else if (answered && i === chosen) status = "wrong";

            return (
              <Option
                key={i}
                letter={LETTERS[i]}
                text={optionText}
                name={"practice-" + index}
                checked={chosen === i}
                onChange={() => chooseAnswer(i)}
                status={status}
              />
            );
          })}
        </div>

        {answered && (
          <div className={isCorrect ? "feedback good" : "feedback bad"} role="status">
            <p>
              <strong>{isCorrect ? "Correct!" : "Not quite."}</strong>{" "}
              {!isCorrect && "The right answer is " + question.options[question.correctAnswer] + "."}
            </p>
            {question.explanation && <p>{question.explanation}</p>}
          </div>
        )}
      </fieldset>

      <div className="quiz-nav">
        <button className="btn" disabled={index === 0} onClick={() => setIndex(index - 1)}>
          Previous
        </button>
        {isLast ? (
          <button className="btn btn-primary" disabled={!answered} onClick={() => setFinished(true)}>
            See summary
          </button>
        ) : (
          <button className="btn btn-primary" disabled={!answered} onClick={() => setIndex(index + 1)}>
            Next question
          </button>
        )}
      </div>
    </section>
  );
}

export default Practice;
