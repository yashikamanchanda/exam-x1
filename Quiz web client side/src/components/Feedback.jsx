import { useState } from "react";
import { addFeedback, getFeedback } from "../storage.js";

// Feedback page: a star rating, a topic and a message.
// No server in this project, so feedback is saved in the browser.
// The admin can read it on the Admin panel.

const TOPICS = ["Suggestion", "Report a problem", "Questions and answers", "Design and layout", "Other"];
const RATING_WORDS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

function Feedback({ user }) {
  const [rating, setRating] = useState(0);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  // Only this student's earlier feedback
  const myFeedback = getFeedback().filter((item) => item.email === user.email);

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = {};
    if (rating === 0) newErrors.rating = "Choose a rating from 1 to 5 stars.";
    if (message.trim().length < 10) newErrors.message = "Write at least 10 characters.";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    addFeedback({
      name: user.name,
      email: user.email,
      rating: rating,
      topic: topic,
      message: message.trim(),
      date: new Date().toLocaleString(),
    });
    setSent(true);
    setRating(0);
    setMessage("");
  }

  return (
    <section>
      <div className="page-title">
        <h1>Feedback</h1>
        <p className="muted">Tell us what you like and what we should improve.</p>
      </div>

      <div className="help-grid">
        <form className="card" onSubmit={handleSubmit} noValidate>
          <h2 className="card-heading">Share your feedback</h2>

          {sent && (
            <p className="form-success" role="status">
              Thanks for your feedback.
            </p>
          )}

          <div className="profile-fields">
            {/* Five radio buttons that look like stars */}
            <fieldset className="field">
              <legend>How would you rate QuizHub?</legend>
              <div className="stars">
                {[1, 2, 3, 4, 5].map((number) => (
                  <label key={number} className={number <= rating ? "star on" : "star"}>
                    <input
                      type="radio"
                      name="rating"
                      value={number}
                      checked={rating === number}
                      onChange={() => setRating(number)}
                    />
                    <span aria-hidden="true">★</span>
                    <span className="sr-only">
                      {number} {number === 1 ? "star" : "stars"}
                    </span>
                  </label>
                ))}
                <span className="muted small">{RATING_WORDS[rating]}</span>
              </div>
              {errors.rating && <p className="field-error">{errors.rating}</p>}
            </fieldset>

            <div className="field">
              <label htmlFor="feedback-topic">Topic</label>
              <select id="feedback-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
                {TOPICS.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="feedback-message">Your feedback</label>
              <textarea
                id="feedback-message"
                rows="5"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                aria-invalid={errors.message ? "true" : "false"}
              />
              {errors.message && <p className="field-error">{errors.message}</p>}
            </div>

            <button type="submit" className="btn btn-primary">
              Send feedback
            </button>
          </div>
        </form>

        <div className="card">
          <h2 className="card-heading">Your earlier feedback</h2>
          {myFeedback.length === 0 ? (
            <p className="muted">You have not sent any feedback yet.</p>
          ) : (
            <ul className="feedback-list">
              {myFeedback.map((item, index) => (
                <li key={index}>
                  <p>
                    <span className="stars-text" aria-label={item.rating + " stars"}>
                      {"★".repeat(item.rating)}
                      {"☆".repeat(5 - item.rating)}
                    </span>{" "}
                    <strong>{item.topic}</strong>
                  </p>
                  <p>{item.message}</p>
                  <p className="muted small">{item.date}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

export default Feedback;
