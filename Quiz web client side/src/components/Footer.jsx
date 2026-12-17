import { categories } from "../data/questions.js";

// Dark footer at the bottom of the landing page

function Footer({ onNavigate, onOpenCategory }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <p className="footer-logo">
            <span className="logo-mark" aria-hidden="true" />
            QuizHub
          </p>
          <p>Practise quizzes and exams anytime. Built as a B.Tech project.</p>
        </div>

        <div>
          <h3>Subjects</h3>
          <ul>
            {categories.map((cat) => (
              <li key={cat.id}>
                <button onClick={() => onOpenCategory(cat.id)}>{cat.name}</button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Your progress</h3>
          <ul>
            <li>
              <button onClick={() => onNavigate("dashboard")}>Dashboard</button>
            </li>
            <li>
              <button onClick={() => onNavigate("daily")}>Daily challenge</button>
            </li>
            <li>
              <button onClick={() => onNavigate("leaderboard")}>Leaderboard</button>
            </li>
            <li>
              <button onClick={() => onNavigate("login")}>Log in</button>
            </li>
            <li>
              <button onClick={() => onNavigate("signup")}>Sign up</button>
            </li>
          </ul>
        </div>

        <div>
          <h3>Help</h3>
          <ul>
            <li>
              <button onClick={() => onNavigate("resources")}>Study resources</button>
            </li>
            <li>
              <button onClick={() => onNavigate("categories")}>All categories</button>
            </li>
            <li>
              <button onClick={() => onNavigate("help")}>About and FAQs</button>
            </li>
            <li>
              <button onClick={() => onNavigate("contact")}>Contact support</button>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 QuizHub. Made for learning.</p>
      </div>
    </footer>
  );
}

export default Footer;
