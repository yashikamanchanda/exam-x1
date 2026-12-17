import { useState } from "react";
import { getAttemptsFor, clearHistoryFor } from "../utils.js";

// Exam history: every quiz the student has finished, newest first.
// Filter by passed or failed, or search by quiz name.

function History({ user, onNavigate }) {
  const [attempts, setAttempts] = useState(getAttemptsFor(user.email));
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  function handleClear() {
    if (window.confirm("Delete all of your saved results?")) {
      clearHistoryFor(user.email);
      setAttempts([]);
    }
  }

  const shown = attempts.filter((attempt) => {
    if (filter === "passed" && !attempt.passed) return false;
    if (filter === "failed" && attempt.passed) return false;
    return attempt.quiz.toLowerCase().includes(search.trim().toLowerCase());
  });

  return (
    <section>
      <div className="page-title page-head">
        <div>
          <h1>Exam history</h1>
          <p className="muted">
            {attempts.length} {attempts.length === 1 ? "attempt" : "attempts"} saved in this browser.
          </p>
        </div>
        {attempts.length > 0 && (
          <button className="btn" onClick={handleClear}>
            Delete my results
          </button>
        )}
      </div>

      {attempts.length === 0 ? (
        <div className="card narrow empty-state">
          <p className="muted">No attempts yet. Finish a quiz and it will be listed here.</p>
          <div className="btn-row">
            <button className="btn btn-primary" onClick={() => onNavigate("subjects")}>
              Choose a quiz
            </button>
          </div>
        </div>
      ) : (
        <div className="card">
          <div className="filter-row">
            <div className="difficulty-filter" role="group" aria-label="Show">
              {["all", "passed", "failed"].map((option) => (
                <button
                  key={option}
                  className={filter === option ? "chip-btn active" : "chip-btn"}
                  aria-pressed={filter === option}
                  onClick={() => setFilter(option)}
                >
                  {option === "all" ? "All" : option === "passed" ? "Passed" : "Failed"}
                </button>
              ))}
            </div>
            <div className="field search-field">
              <label htmlFor="history-search">Search by quiz name</label>
              <input id="history-search" type="search" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>

          {shown.length === 0 ? (
            <p className="muted">No attempts match.</p>
          ) : (
            <div className="table-wrap">
              <table className="history-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Quiz</th>
                    <th>Score</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((attempt, index) => (
                    <tr key={index}>
                      <td>{attempt.date}</td>
                      <td>{attempt.quiz}</td>
                      <td>
                        {attempt.correct} / {attempt.total} ({attempt.percentage}%)
                      </td>
                      <td>
                        <span className={attempt.passed ? "badge correct" : "badge wrong"}>
                          {attempt.passed ? "Pass" : "Fail"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default History;
