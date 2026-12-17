import { useState } from "react";
import { categories, DIFFICULTIES } from "../data/questions.js";
import { addCustomQuiz, getAllQuizzes } from "../storage.js";

// Form on the Admin panel for adding a new quiz with its questions.
// onSaved runs after the quiz is saved, so the Admin panel can show it in the list.

// A blank question with 4 empty options
function emptyQuestion() {
  return { question: "", options: ["", "", "", ""], correctAnswer: 0 };
}

function AdminQuizForm({ onSaved }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(categories[0].id);
  const [difficulty, setDifficulty] = useState("Easy");
  const [minutes, setMinutes] = useState(2);
  const [questions, setQuestions] = useState([emptyQuestion()]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Change one field of one question
  function updateQuestion(index, field, value) {
    const updated = [...questions];
    updated[index] = { ...updated[index], [field]: value };
    setQuestions(updated);
  }

  // Change one option of one question
  function updateOption(questionIndex, optionIndex, value) {
    const updated = [...questions];
    const options = [...updated[questionIndex].options];
    options[optionIndex] = value;
    updated[questionIndex] = { ...updated[questionIndex], options: options };
    setQuestions(updated);
  }

  function removeQuestion(index) {
    setQuestions(questions.filter((question, i) => i !== index));
  }

  // Returns an error message, or "" if everything is filled in
  function check() {
    if (title.trim().length < 3) return "Enter a quiz title (at least 3 letters).";
    const titleUsed = getAllQuizzes().some((quiz) => quiz.title.toLowerCase() === title.trim().toLowerCase());
    if (titleUsed) return "A quiz with this title already exists.";
    if (minutes < 1 || minutes > 60) return "Time limit must be between 1 and 60 minutes.";
    if (questions.length === 0) return "Add at least one question.";
    for (let i = 0; i < questions.length; i++) {
      if (questions[i].question.trim() === "") return "Question " + (i + 1) + " has no text.";
      for (let j = 0; j < 4; j++) {
        if (questions[i].options[j].trim() === "") return "Question " + (i + 1) + " has an empty option.";
      }
    }
    return "";
  }

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    const problem = check();
    if (problem) {
      setError(problem);
      return;
    }

    addCustomQuiz({
      // Date.now() gives a different number every millisecond, so the id is unique
      id: "custom-" + Date.now(),
      category: category,
      difficulty: difficulty,
      icon: title.trim().slice(0, 2).toUpperCase(),
      title: title.trim(),
      description: description.trim() || "Added by the admin.",
      timeLimit: minutes * 60,
      addedByAdmin: true,
      questions: questions.map((question, index) => ({
        id: index + 1,
        question: question.question.trim(),
        options: question.options.map((option) => option.trim()),
        correctAnswer: Number(question.correctAnswer),
      })),
    });

    // Empty the form for the next quiz
    setTitle("");
    setDescription("");
    setQuestions([emptyQuestion()]);
    setError("");
    setMessage("Quiz saved. Students can find it on the Quizzes and exams page now.");
    onSaved();
  }

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <h2 className="card-heading">Add a new quiz</h2>

      <div className="profile-fields">
        <div className="field">
          <label htmlFor="q-title">Quiz title</label>
          <input id="q-title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>

        <div className="field">
          <label htmlFor="q-description">Short description</label>
          <input id="q-description" type="text" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>

        <div className="field-row three">
          <div className="field">
            <label htmlFor="q-category">Category</label>
            <select id="q-category" value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="q-difficulty">Difficulty</label>
            <select id="q-difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
              {DIFFICULTIES.map((level) => (
                <option key={level}>{level}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="q-minutes">Time limit (minutes)</label>
            <input
              id="q-minutes"
              type="number"
              min="1"
              max="60"
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value))}
            />
          </div>
        </div>

        {/* One box per question */}
        {questions.map((question, qIndex) => (
          <fieldset key={qIndex} className="admin-question">
            <legend>Question {qIndex + 1}</legend>

            <div className="field">
              <label htmlFor={"q-text-" + qIndex}>Question text</label>
              <input
                id={"q-text-" + qIndex}
                type="text"
                value={question.question}
                onChange={(e) => updateQuestion(qIndex, "question", e.target.value)}
              />
            </div>

            <div className="field-row">
              {question.options.map((option, oIndex) => (
                <div key={oIndex} className="field">
                  <label htmlFor={"q-" + qIndex + "-option-" + oIndex}>Option {"ABCD"[oIndex]}</label>
                  <input
                    id={"q-" + qIndex + "-option-" + oIndex}
                    type="text"
                    value={option}
                    onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                  />
                </div>
              ))}
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor={"q-correct-" + qIndex}>Correct answer</label>
                <select
                  id={"q-correct-" + qIndex}
                  value={question.correctAnswer}
                  onChange={(e) => updateQuestion(qIndex, "correctAnswer", Number(e.target.value))}
                >
                  <option value={0}>Option A</option>
                  <option value={1}>Option B</option>
                  <option value={2}>Option C</option>
                  <option value={3}>Option D</option>
                </select>
              </div>
              {questions.length > 1 && (
                <button type="button" className="btn remove-btn" onClick={() => removeQuestion(qIndex)}>
                  Remove question {qIndex + 1}
                </button>
              )}
            </div>
          </fieldset>
        ))}

        <button type="button" className="btn" onClick={() => setQuestions([...questions, emptyQuestion()])}>
          Add another question
        </button>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        {message && (
          <p className="form-success" role="status">
            {message}
          </p>
        )}

        <button type="submit" className="btn btn-primary">
          Save quiz
        </button>
      </div>
    </form>
  );
}

export default AdminQuizForm;
