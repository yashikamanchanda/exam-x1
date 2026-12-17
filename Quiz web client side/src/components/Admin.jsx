import { useState } from "react";
import { getCategory } from "../data/questions.js";
import { loadHistory, deleteAttemptAt, getAttemptsFor, getStats, formatDuration } from "../utils.js";
import { getAllUsers } from "../auth.js";
import { getAllQuizzes, deleteCustomQuiz, getMessages, getFeedback } from "../storage.js";
import AdminQuizForm from "./AdminQuizForm.jsx";

// Admin panel: only accounts with role "admin" can open it (App.jsx checks this).
// Four tabs: quizzes, students, results, and messages with feedback.

const TABS = [
  { id: "quizzes", label: "Quizzes and questions" },
  { id: "students", label: "Students" },
  { id: "results", label: "Results" },
  { id: "messages", label: "Messages and feedback" },
];

function Admin() {
  const [tab, setTab] = useState("quizzes");
  // Changing this number makes the page read the saved data again after a change
  const [version, setVersion] = useState(0);

  function refresh() {
    setVersion(version + 1);
  }

  return (
    <section>
      <div className="page-title">
        <h1>Admin panel</h1>
        <p className="muted">Manage quizzes, students and results.</p>
      </div>

      <div className="category-tabs" role="group" aria-label="Admin sections">
        {TABS.map((item) => (
          <button
            key={item.id}
            className={tab === item.id ? "category-tab active" : "category-tab"}
            aria-pressed={tab === item.id}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "quizzes" && <QuizzesTab onChange={refresh} />}
      {tab === "students" && <StudentsTab />}
      {tab === "results" && <ResultsTab onChange={refresh} />}
      {tab === "messages" && <MessagesTab />}
    </section>
  );
}

// ---------- Tab 1: quizzes ----------
function QuizzesTab({ onChange }) {
  const allQuizzes = getAllQuizzes();

  function handleDelete(quiz) {
    if (window.confirm('Delete the quiz "' + quiz.title + '"?')) {
      deleteCustomQuiz(quiz.id);
      onChange();
    }
  }

  return (
    <>
      <div className="card">
        <h2 className="card-heading">All quizzes ({allQuizzes.length})</h2>
        <p className="muted small">
          Built-in quizzes come from data/questions.js and can only be changed there. Quizzes
          added here can be deleted.
        </p>
        <div className="table-wrap">
          <table className="history-table">
            <thead>
              <tr>
                <th>Quiz</th>
                <th>Category</th>
                <th>Level</th>
                <th>Questions</th>
                <th>Time</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {allQuizzes.map((quiz) => {
                const category = getCategory(quiz.category);
                return (
                  <tr key={quiz.id}>
                    <td>{quiz.title}</td>
                    <td>{category ? category.name : ""}</td>
                    <td>{quiz.difficulty}</td>
                    <td>{quiz.questions.length}</td>
                    <td>{formatDuration(quiz.timeLimit)}</td>
                    <td>
                      {quiz.addedByAdmin ? (
                        <button className="chip-btn" onClick={() => handleDelete(quiz)}>
                          Delete
                        </button>
                      ) : (
                        <span className="muted small">Built-in</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <AdminQuizForm onSaved={onChange} />
    </>
  );
}

// ---------- Tab 2: students ----------
function StudentsTab() {
  const students = getAllUsers().filter((user) => user.role !== "admin");

  return (
    <div className="card">
      <h2 className="card-heading">Student records ({students.length})</h2>
      <div className="table-wrap">
        <table className="history-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Joined</th>
              <th>Quizzes</th>
              <th>Average</th>
              <th>Points</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => {
              const stats = getStats(getAttemptsFor(student.email));
              return (
                <tr key={student.email}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>
                    {student.course}, {student.year}
                  </td>
                  <td>{new Date(student.createdAt).toLocaleDateString()}</td>
                  <td>{stats.attempts}</td>
                  <td>{stats.average}%</td>
                  <td>{stats.points}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---------- Tab 3: results ----------
function ResultsTab({ onChange }) {
  const history = loadHistory();

  function handleDelete(index) {
    if (window.confirm("Delete this result?")) {
      deleteAttemptAt(index);
      onChange();
    }
  }

  return (
    <div className="card">
      <h2 className="card-heading">All results ({history.length})</h2>
      {history.length === 0 ? (
        <p className="muted">No student has finished a quiz yet.</p>
      ) : (
        <div className="table-wrap">
          <table className="history-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Student</th>
                <th>Quiz</th>
                <th>Score</th>
                <th>Result</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {history.map((attempt, index) => (
                <tr key={index}>
                  <td>{attempt.date}</td>
                  <td>{attempt.student}</td>
                  <td>{attempt.quiz}</td>
                  <td>
                    {attempt.correct} / {attempt.total} ({attempt.percentage}%)
                  </td>
                  <td>
                    <span className={attempt.passed ? "badge correct" : "badge wrong"}>
                      {attempt.passed ? "Pass" : "Fail"}
                    </span>
                  </td>
                  <td>
                    <button className="chip-btn" onClick={() => handleDelete(index)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ---------- Tab 4: messages and feedback ----------
function MessagesTab() {
  const messages = getMessages();
  const feedback = getFeedback();

  return (
    <div className="help-grid">
      <div className="card">
        <h2 className="card-heading">Support messages ({messages.length})</h2>
        {messages.length === 0 ? (
          <p className="muted">No messages yet.</p>
        ) : (
          <ul className="feedback-list">
            {messages.map((item, index) => (
              <li key={index}>
                <p>
                  <strong>{item.name}</strong> ({item.email})
                </p>
                {item.topic && <p className="card-category">{item.topic}</p>}
                <p>{item.message}</p>
                <p className="muted small">{item.date}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="card">
        <h2 className="card-heading">Feedback ({feedback.length})</h2>
        {feedback.length === 0 ? (
          <p className="muted">No feedback yet.</p>
        ) : (
          <ul className="feedback-list">
            {feedback.map((item, index) => (
              <li key={index}>
                <p>
                  <span className="stars-text" aria-label={item.rating + " stars"}>
                    {"★".repeat(item.rating)}
                    {"☆".repeat(5 - item.rating)}
                  </span>{" "}
                  <strong>{item.name}</strong>
                </p>
                <p className="card-category">{item.topic}</p>
                <p>{item.message}</p>
                <p className="muted small">{item.date}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Admin;
