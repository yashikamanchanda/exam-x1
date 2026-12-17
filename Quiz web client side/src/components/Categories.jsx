import { categories, DIFFICULTIES } from "../data/questions.js";
import { getAllQuizzes } from "../storage.js";

// Categories page: one card per subject with its quizzes and levels.
// Clicking a card opens the Subjects page with that category already chosen.

function Categories({ onOpenCategory }) {
  const allQuizzes = getAllQuizzes();

  return (
    <section>
      <div className="page-title">
        <h1>Categories</h1>
        <p className="muted">Browse the subjects and pick the one you want to practise.</p>
      </div>

      <div className="category-grid">
        {categories.map((cat) => {
          const inCategory = allQuizzes.filter((quiz) => quiz.category === cat.id);
          // Only the levels that this category really has
          const levels = DIFFICULTIES.filter((level) => inCategory.some((quiz) => quiz.difficulty === level));

          return (
            <article key={cat.id} className="card category-card">
              <span className="category-icon big" aria-hidden="true">
                {cat.icon}
              </span>
              <h2 className="card-heading">{cat.name}</h2>
              <p className="muted">{cat.description}</p>

              <p className="small">
                <strong>{inCategory.length}</strong> {inCategory.length === 1 ? "quiz" : "quizzes"}
                {levels.length > 0 && ", levels: " + levels.join(", ")}
              </p>

              <ul className="topic-list">
                {inCategory.map((quiz) => (
                  <li key={quiz.id}>{quiz.title}</li>
                ))}
              </ul>

              <button className="btn btn-primary card-action" onClick={() => onOpenCategory(cat.id)}>
                View {cat.name} quizzes
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Categories;
