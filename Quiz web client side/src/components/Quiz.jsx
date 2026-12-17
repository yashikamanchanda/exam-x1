import { useState, useEffect } from "react";
import Timer from "./Timer.jsx";
import QuestionPalette from "./QuestionPalette.jsx";
import QuestionCard from "./QuestionCard.jsx";
import ReviewAnswers from "./ReviewAnswers.jsx";
import SubmitConfirm from "./SubmitConfirm.jsx";

// The screen where the user answers questions.
// Laid out like a computer-based exam: question on the left,
// timer and question palette on the right.
//
// It has three steps, and the timer keeps running in all of them:
// "exam"    answer the questions
// "review"  see which questions are answered, not answered or marked for review
// "confirm" last check before the answers are submitted

function Quiz({ quiz, onFinish }) {
  const total = quiz.questions.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  // One slot per question, null means "not answered yet"
  const [answers, setAnswers] = useState(Array(total).fill(null));
  // One true/false per question: true means "marked for review"
  const [marked, setMarked] = useState(Array(total).fill(false));
  const [step, setStep] = useState("exam");
  const [timeLeft, setTimeLeft] = useState(quiz.timeLimit);

  // Countdown: every time timeLeft changes, wait 1 second and take 1 away.
  // When it reaches 0, finish the quiz.
  useEffect(() => {
    if (timeLeft === 0) {
      onFinish(answers, true);
      return;
    }
    const timerId = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);

    // Cleanup: stop the old timeout if the component leaves the screen
    return () => clearTimeout(timerId);
  }, [timeLeft]);

  function selectAnswer(optionIndex) {
    // Copy the array, change one item, then save the copy (never change state directly)
    const updated = [...answers];
    updated[currentIndex] = optionIndex;
    setAnswers(updated);
  }

  function toggleMark() {
    const updated = [...marked];
    updated[currentIndex] = !updated[currentIndex];
    setMarked(updated);
  }

  // Used by the palette and the review page: open one question
  function goToQuestion(index) {
    setCurrentIndex(index);
    setStep("exam");
  }

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;

  return (
    <section className="quiz">
      <div className="quiz-main">
        <p className="quiz-subject">{quiz.title}</p>

        {step === "exam" && (
          <>
            <QuestionCard
              question={quiz.questions[currentIndex]}
              number={currentIndex + 1}
              total={total}
              selected={answers[currentIndex]}
              onSelect={selectAnswer}
            />

            <div className="quiz-nav">
              <button className="btn" disabled={isFirst} onClick={() => setCurrentIndex(currentIndex - 1)}>
                Previous
              </button>
              <button className="btn" disabled={isLast} onClick={() => setCurrentIndex(currentIndex + 1)}>
                Next
              </button>
              <button
                className={marked[currentIndex] ? "btn btn-marked" : "btn"}
                aria-pressed={marked[currentIndex]}
                onClick={toggleMark}
              >
                {marked[currentIndex] ? "Marked for review" : "Mark for review"}
              </button>
              <button className="btn btn-primary submit" onClick={() => setStep("review")}>
                Review and submit
              </button>
            </div>
          </>
        )}

        {step === "review" && (
          <ReviewAnswers
            questions={quiz.questions}
            answers={answers}
            marked={marked}
            onOpenQuestion={goToQuestion}
            onBack={() => setStep("exam")}
            onSubmit={() => setStep("confirm")}
          />
        )}

        {step === "confirm" && (
          <SubmitConfirm
            answers={answers}
            marked={marked}
            timeLeft={timeLeft}
            onBack={() => setStep("exam")}
            onConfirm={() => onFinish(answers, false)}
          />
        )}
      </div>

      <aside className="quiz-side">
        <Timer timeLeft={timeLeft} totalTime={quiz.timeLimit} />
        <QuestionPalette
          answers={answers}
          marked={marked}
          currentIndex={step === "exam" ? currentIndex : -1}
          onJump={goToQuestion}
        />
      </aside>
    </section>
  );
}

export default Quiz;
