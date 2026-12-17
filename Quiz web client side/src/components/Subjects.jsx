import { useState } from "react";
import { categories, DIFFICULTIES } from "../data/questions.js";
import { getAllQuizzes } from "../storage.js";
import QuizCard from "./QuizCard.jsx";

// Subjects and categories page.
// Two filters: which category, and which difficulty level.

function Subjects({ initialCategory, onSelectQuiz, email }) {
  const [category, setCategory] = useState(initialCategory || "all");
  const [difficulty, setDifficulty] = useState("all");

  // Keep only the quizzes that match both filters
  // Built-in quizzes plus the ones the admin added
  const shown = getAllQuizzes().filter((quiz) => {
    const categoryMatches = category === "all" || quiz.category === category;
    const difficultyMatches = difficulty === "all" || quiz.difficulty === difficulty;
    return categoryMatches && difficultyMatches;
  });

  return (
    <section>
      <div className="page-title">
        <h1>Quizzes and exams</h1>
        <p className="muted">Choose a category and a difficulty level, then pick a quiz.</p>
      </div>

      {/* Category buttons. aria-pressed tells screen readers which one is on. */}
      <div className="category-tabs" role="group" aria-label="Category">
        <button
          className={category === "all" ? "category-tab active" : "category-tab"}
          aria-pressed={category === "all"}
          onClick={() => setCategory("all")}
        >
          <span className="category-icon" aria-hidden="true">★</span>
          All subjects
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={category === cat.id ? "category-tab active" : "category-tab"}
            aria-pressed={category === cat.id}
            onClick={() => setCategory(cat.id)}
          >
            <span className="category-icon" aria-hidden="true">
              {cat.icon}
            </span>
            {cat.name}
          </button>
        ))}
      </div>

      {/* Difficulty buttons */}
      <div className="difficulty-filter" role="group" aria-label="Difficulty">
        <span className="filter-label">Level:</span>
        {["all", ...DIFFICULTIES].map((level) => (
          <button
            key={level}
            className={difficulty === level ? "chip-btn active" : "chip-btn"}
            aria-pressed={difficulty === level}
            onClick={() => setDifficulty(level)}
          >
            {level === "all" ? "All levels" : level}
          </button>
        ))}
      </div>

      <p className="muted small" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "quiz" : "quizzes"}
      </p>

      {shown.length === 0 ? (
        <div className="empty-box">
          <p>No quizzes match these filters yet. Try another level or category.</p>
        </div>
      ) : (
        <div className="quiz-grid">
          {shown.map((quiz) => (
            <QuizCard key={quiz.id} quiz={quiz} email={email} onSelect={() => onSelectQuiz(quiz)} />
          ))}
        </div>
      )}
    </section>
  );
}

export default Subjects;
