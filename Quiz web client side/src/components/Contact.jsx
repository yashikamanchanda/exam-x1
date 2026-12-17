import { useState } from "react";
import { addMessage } from "../storage.js";

// Contact support page: a form to ask a question or report a problem.
// user is the logged-in student, or null for visitors.
// Logged-in students do not need to type their name and email again.

const TOPICS = ["Login or account", "Taking a quiz", "Scores and results", "Technical problem", "Other"];

function Contact({ user }) {
  const [name, setName] = useState(user ? user.name : "");
  const [email, setEmail] = useState(user ? user.email : "");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function validate() {
    const newErrors = {};
    if (name.trim().length < 2) newErrors.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) newErrors.email = "Enter a valid email, like name@example.com.";
    if (message.trim().length < 10) newErrors.message = "Write at least 10 characters.";
    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // No server in this project, so the message is saved in the browser
    addMessage({
      name: name.trim(),
      email: email.trim(),
      topic: topic,
      message: message.trim(),
      date: new Date().toLocaleString(),
    });

    setSent(true);
    setMessage("");
  }

  return (
    <section>
      <div className="page-title">
        <h1>Contact support</h1>
        <p className="muted">Have a question or a problem? Send us a message and we will help.</p>
      </div>

      <div className="help-grid">
        <div className="card">
          <h2 className="card-heading">Send a message</h2>

          {sent && (
            <p className="form-success" role="status">
              Thanks, your message has been sent to the support team.
            </p>
          )}

          <form onSubmit={handleSubmit} noValidate className="contact-form">
            <div className="field">
              <label htmlFor="contact-name">Name</label>
              <input id="contact-name" type="text" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={errors.name ? "true" : "false"} />
              {errors.name && <p className="field-error">{errors.name}</p>}
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email</label>
              <input id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={errors.email ? "true" : "false"} />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>

            <div className="field">
              <label htmlFor="contact-topic">What do you need help with?</label>
              <select id="contact-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
                {TOPICS.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" rows="5" value={message} onChange={(e) => setMessage(e.target.value)} aria-invalid={errors.message ? "true" : "false"} />
              {errors.message && <p className="field-error">{errors.message}</p>}
            </div>

            <button type="submit" className="btn btn-primary">
              Send message
            </button>
          </form>
          <p className="muted small">This is a demo: messages are saved in this browser and shown on the Admin panel.</p>
        </div>

        <div className="card">
          <h2 className="card-heading">Other ways to reach us</h2>
          <ul className="notes">
            <li>Email: support@quizhub.com</li>
            <li>Office hours: Monday to Friday, 10 AM to 5 PM</li>
            <li>We usually reply within 1 working day.</li>
          </ul>
          <h3>Before you write</h3>
          <ul className="notes">
            <li>Forgot your password? Ask here and give the email you signed up with.</li>
            <li>A quiz stopped working? Tell us the quiz name and what happened.</li>
            <li>Many answers are already on the Help and FAQ page.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Contact;
