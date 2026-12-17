import { useState } from "react";
import { getDailyQuestions, getTodaysDaily, saveDailyResult, getDailyStreak, formatDateKey, toDateKey } from "../storage.js";
import QuestionCard from "./QuestionCard.jsx";
import ReviewItem from "./ReviewItem.jsx";

// Daily challenge: 5 questions from different subjects, new ones every day.
// Each student can do it once a day. Doing it every day builds a streak.

function DailyChallenge({ user }) {
  const questions = getDailyQuestions();
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  // Today's saved result (null until the student submits)
  const [todaysResult, setTodaysResult] = useState(getTodaysDaily(user.email));
  // true only right after submitting, so the review can be shown once
  const [justFinished, setJustFinished] = useState(false);
  const [error, setError] = useState("");

  const streak = getDailyStreak(user.email);
  const today = formatDateKey(toDateKey(new Date()));

  function selectAnswer(questionIndex, optionIndex) {
    const updated = [...answers];
    updated[questionIndex] = optionIndex;
    setAnswers(updated);
  }

  function handleSubmit() {
    if (answers.includes(null)) {
      setError("Answer all " + questions.length + " questions before you submit.");
      return;
    }
    let correct = 0;
    for (let i = 0; i < questions.length; i++) {
      if (answers[i] === questions[i].correctAnswer) correct++;
    }
    saveDailyResult(user.email, correct, questions.length);
    setTodaysResult(getTodaysDaily(user.email));
    setJustFinished(true);
    setError("");
  }

  // ---------- Already done today ----------
  if (todaysResult) {
    return (
      <section>
        <div className="page-title">
          <h1>Daily challenge</h1>
          <p className="muted">{today}</p>
        </div>

        <div className="card daily-done">
          <h2 className="card-heading">
            You scored {todaysResult.correct} out of {todaysResult.total} today
          </h2>
          <p>
            Current streak: <strong>{streak} {streak === 1 ? "day" : "days"}</strong>. Come back
            tomorrow for new questions and keep your streak going.
          </p>
        </div>

        {justFinished && (
          <>
            <h2>Review today's answers</h2>
            <div className="review-list">
              {questions.map((question, index) => (
                <ReviewItem key={index} number={index + 1} question={question} userAnswer={answers[index]} />
              ))}
            </div>
          </>
        )}
      </section>
    );
  }

  // ---------- Not done yet ----------
  return (
    <section>
      <div className="page-title">
        <h1>Daily challenge</h1>
        <p className="muted">
          {today}. {questions.length} questions from different subjects. No timer. Current streak:{" "}
          <strong>
            {streak} {streak === 1 ? "day" : "days"}
          </strong>
          .
        </p>
      </div>

      <div className="daily-list">
        {questions.map((question, index) => (
          <div key={index}>
            <p className="card-category">From: {question.quizTitle}</p>
            <QuestionCard
              question={{ ...question, id: "daily-" + index }}
              number={index + 1}
              total={questions.length}
              selected={answers[index]}
              onSelect={(optionIndex) => selectAnswer(index, optionIndex)}
            />
          </div>
        ))}
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div className="btn-row">
        <button className="btn btn-primary btn-large" onClick={handleSubmit}>
          Submit today's challenge
        </button>
      </div>
    </section>
  );
}

export default DailyChallenge;
