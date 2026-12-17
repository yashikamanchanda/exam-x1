import { getAllQuizzes } from "../storage.js";

// Help and FAQ page: about the project and frequently asked questions.
// The contact form has its own page now (Contact.jsx).

const faqs = [
  {
    question: "Do I need an account to take a quiz?",
    answer: "Yes. Create a free account so your results, dashboard and leaderboard place are saved to your name. You can also use the demo account.",
  },
  {
    question: "How is my score calculated?",
    answer: "Each correct answer gives 1 mark (and 10 points). Wrong or skipped answers give 0. You pass with 40% or more.",
  },
  {
    question: "What happens when the timer reaches zero?",
    answer: "Your answers are submitted automatically and you see your result straight away.",
  },
  {
    question: "Can I change an answer?",
    answer: "Yes. Use Previous, Next or the numbered question buttons to go back and pick a different option before you submit.",
  },
  {
    question: "What does Mark for review do?",
    answer: "It colours the question amber in the palette so you remember to check it. Before submitting, the review page lists every marked question.",
  },
  {
    question: "What is the difference between Practice mode and an exam?",
    answer: "Practice mode has no timer, shows the right answer after every question and does not save your score. Exams are timed and saved to your history.",
  },
  {
    question: "How does the Daily challenge work?",
    answer: "Every day there are 5 new questions from different subjects. You can do it once a day. Do it every day to build a streak.",
  },
  {
    question: "Where are my results saved?",
    answer: "In your browser's local storage. They stay after you close the page, but they are not shared with other devices.",
  },
  {
    question: "How do I get a badge?",
    answer: "Collect points by answering correctly. Badges unlock at 50, 150 and 300 points. See the Achievements page.",
  },
  {
    question: "I forgot my password. What do I do?",
    answer: "Send a message from the Contact support page with the email you signed up with.",
  },
];

function Help({ onNavigate }) {
  const quizCount = getAllQuizzes().length;

  return (
    <section>
      <div className="page-title">
        <h1>Help and FAQ</h1>
        <p className="muted">Learn about the project and find quick answers.</p>
      </div>

      <div className="help-grid">
        {/* About */}
        <div className="card">
          <h2 className="card-heading">About the project</h2>
          <p>
            QuizHub is a quiz and exam practice platform. It lets students
            take timed multiple-choice quizzes, get their score instantly and review every answer.
          </p>
          <p>
            It is built with React, JavaScript, HTML and CSS. Questions are stored in the app, and
            results, accounts and messages are saved in the browser using localStorage.
            Passwords are saved as SHA-256 hashes, never as plain text.
          </p>
          <ul className="notes">
            <li>{quizCount} quizzes across Computer Science, Mathematics, General Knowledge and Programming</li>
            <li>Easy, Medium and Hard levels</li>
            <li>Practice mode and a daily challenge</li>
            <li>Dashboard, performance charts, leaderboard and achievements</li>
          </ul>
        </div>

        {/* Link to the contact page */}
        <div className="card">
          <h2 className="card-heading">Still need help?</h2>
          <p>
            If your question is not answered below, write to the support team. We usually reply
            within 1 working day.
          </p>
          <div className="btn-row">
            <button className="btn btn-primary" onClick={() => onNavigate("contact")}>
              Contact support
            </button>
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="card">
        <h2 className="card-heading">Frequently asked questions</h2>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question} className="faq">
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Help;
