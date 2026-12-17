import { categories } from "../data/questions.js";
import { getAllQuizzes } from "../storage.js";
import { resources, preparationTips } from "../data/resources.js";

// Study resources: notes, formulas, practice quizzes and links for each category.
// <details> is a built-in HTML element that opens and closes when clicked.

function Resources({ onSelectQuiz }) {
  return (
    <section>
      <div className="page-title">
        <h1>Study materials</h1>
        <p className="muted">Revise the key points, then test yourself with a practice quiz.</p>
      </div>

      <div className="card tips-card">
        <h2 className="card-heading">Preparation tips</h2>
        <ol className="tips">
          {preparationTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ol>
      </div>

      <div className="resource-list">
        {resources.map((item, index) => {
          const category = categories.find((cat) => cat.id === item.category);
          const practice = getAllQuizzes().filter((quiz) => quiz.category === item.category);

          return (
            // The first subject starts open
            <details key={item.category} className="resource" open={index === 0}>
              <summary>
                <span className="category-icon" aria-hidden="true">
                  {category.icon}
                </span>
                <span>
                  <strong>{category.name}</strong>
                  <small>{category.description}</small>
                </span>
              </summary>

              <div className="resource-body">
                <div>
                  <h3>Notes</h3>
                  <ul className="notes">
                    {item.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3>{item.formulasTitle}</h3>
                  <ul className="formulas">
                    {item.formulas.map((formula) => (
                      <li key={formula}>{formula}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3>Practice questions</h3>
                  <div className="practice-buttons">
                    {practice.map((quiz) => (
                      <button key={quiz.id} className="chip-btn" onClick={() => onSelectQuiz(quiz)}>
                        {quiz.title} ({quiz.difficulty})
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3>Useful links</h3>
                  <ul className="links">
                    {item.links.map((link) => (
                      <li key={link.url}>
                        {/* rel="noopener noreferrer" is safer for links that open a new tab */}
                        <a href={link.url} target="_blank" rel="noopener noreferrer">
                          {link.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}

export default Resources;
