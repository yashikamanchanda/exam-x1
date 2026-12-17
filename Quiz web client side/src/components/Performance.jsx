import { categories } from "../data/questions.js";
import { getAttemptsFor, getStats } from "../utils.js";
import { findQuizByTitle } from "../storage.js";

// Performance analysis: scores by subject, best score per quiz,
// strengths and the topics that need more practice.

function Performance({ user, onNavigate }) {
  const attempts = getAttemptsFor(user.email);
  const stats = getStats(attempts);

  if (attempts.length === 0) {
    return (
      <section className="card narrow empty-state">
        <h1>Performance analysis</h1>
        <p className="muted">Finish a quiz and your charts and subject scores will appear here.</p>
        <div className="btn-row">
          <button className="btn btn-primary" onClick={() => onNavigate("subjects")}>
            Choose a quiz
          </button>
        </div>
      </section>
    );
  }

  const passRate = Math.round((stats.passed / stats.attempts) * 100);

  // Average score for each category
  const bySubject = [];
  for (let i = 0; i < categories.length; i++) {
    let total = 0;
    let count = 0;
    for (let j = 0; j < attempts.length; j++) {
      const quiz = findQuizByTitle(attempts[j].quiz);
      if (quiz && quiz.category === categories[i].id) {
        total += attempts[j].percentage;
        count++;
      }
    }
    if (count > 0) {
      bySubject.push({ name: categories[i].name, average: Math.round(total / count), count: count });
    }
  }

  // Best score for each quiz attempted
  const bestByQuiz = [];
  for (let i = 0; i < attempts.length; i++) {
    const found = bestByQuiz.find((item) => item.quiz === attempts[i].quiz);
    if (!found) {
      bestByQuiz.push({ quiz: attempts[i].quiz, best: attempts[i].percentage });
    } else if (attempts[i].percentage > found.best) {
      found.best = attempts[i].percentage;
    }
  }

  // 70% or more is a strength, under 50% needs practice
  const strengths = bestByQuiz.filter((item) => item.best >= 70);
  const needsPractice = bestByQuiz.filter((item) => item.best < 50);

  return (
    <section>
      <div className="page-title">
        <h1>Performance analysis</h1>
        <p className="muted">See where you are strong and what to practise next.</p>
      </div>

      <dl className="stat-tiles">
        <div className="stat-tile blue">
          <dt>Quizzes attempted</dt>
          <dd>{stats.attempts}</dd>
        </div>
        <div className="stat-tile green">
          <dt>Pass rate</dt>
          <dd>{passRate}%</dd>
        </div>
        <div className="stat-tile yellow">
          <dt>Average score</dt>
          <dd>{stats.average}%</dd>
        </div>
        <div className="stat-tile purple">
          <dt>Passed / failed</dt>
          <dd>
            {stats.passed} / {stats.attempts - stats.passed}
          </dd>
        </div>
      </dl>

      <div className="dash-grid">
        <div className="card">
          <h2 className="card-heading">Average score by subject</h2>
          <ul className="hbar-list">
            {bySubject.map((item) => (
              <li key={item.name}>
                <div className="hbar-head">
                  <span>
                    {item.name} <span className="muted small">({item.count} {item.count === 1 ? "attempt" : "attempts"})</span>
                  </span>
                  <strong>{item.average}%</strong>
                </div>
                <div className="hbar-track">
                  <div className="hbar" style={{ width: item.average + "%" }} />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h2 className="card-heading">Best score by quiz</h2>
          <ul className="hbar-list">
            {bestByQuiz.map((item) => (
              <li key={item.quiz}>
                <div className="hbar-head">
                  <span>{item.quiz}</span>
                  <strong>{item.best}%</strong>
                </div>
                <div className="hbar-track">
                  <div className="hbar" style={{ width: item.best + "%" }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="help-grid">
        <div className="card">
          <h2 className="card-heading">Your strengths</h2>
          {strengths.length === 0 ? (
            <p className="muted">Score 70% or more in a quiz and it will show here.</p>
          ) : (
            <ul className="notes">
              {strengths.map((item) => (
                <li key={item.quiz}>
                  {item.quiz}: best {item.best}%
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card">
          <h2 className="card-heading">Needs more practice</h2>
          {needsPractice.length === 0 ? (
            <p className="muted">Nothing under 50%. Good work.</p>
          ) : (
            <>
              <ul className="notes">
                {needsPractice.map((item) => (
                  <li key={item.quiz}>
                    {item.quiz}: best {item.best}%
                  </li>
                ))}
              </ul>
              <div className="btn-row">
                <button className="btn btn-primary" onClick={() => onNavigate("practice")}>
                  Go to practice mode
                </button>
                <button className="btn" onClick={() => onNavigate("resources")}>
                  Read study materials
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default Performance;
