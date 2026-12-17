import { quizzes, categories, PASS_PERCENTAGE } from "../data/questions.js";
import QuizCard from "./QuizCard.jsx";
import { FlagArt, StudentThinking, StudentCoin, StudentLaptop, PodiumArt } from "./Illustrations.jsx";
import Footer from "./Footer.jsx";

// The landing page: the first page every visitor sees

// Small icons used on this page
const playIcon = (
  <svg viewBox="0 0 24 24" className="icon" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.25" />
    <path d="M10 8l6 4-6 4z" fill="currentColor" />
  </svg>
);
const arrowIcon = (
  <svg viewBox="0 0 24 24" className="icon" aria-hidden="true">
    <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// The three illustrated cards
const playCards = [
  {
    art: <StudentThinking />,
    title: "Think it through",
    text: "Every question has four options. Read carefully and pick the best one.",
  },
  {
    art: <StudentCoin />,
    title: "Score marks",
    text: "Each correct answer gives you one mark. Wrong answers cost nothing.",
  },
  {
    art: <StudentLaptop />,
    title: "Learn from mistakes",
    text: "The answer review shows the right answer for every question you missed.",
  },
];

// The three "how it works" steps
const steps = [
  { title: "Pick a quiz", text: "Choose a subject. Each quiz has its own time limit." },
  { title: "Answer the questions", text: "Move between questions and change answers before you submit." },
  { title: "See your score", text: "Get your marks, pass or fail and a full answer review." },
];

function Landing({ user, onNavigate, onSelectQuiz, onOpenCategory }) {
  let totalQuestions = 0;
  for (let i = 0; i < quizzes.length; i++) {
    totalQuestions += quizzes[i].questions.length;
  }

  // Facts shown as coloured pills. All numbers come from questions.js.
  const facts = [
    { value: quizzes.length, label: "Quizzes", color: "blue" },
    { value: totalQuestions, label: "Questions", color: "pink" },
    { value: PASS_PERCENTAGE + "%", label: "Pass mark", color: "green" },
    { value: "Free", label: "No payment", color: "purple" },
  ];

  // Scrolls down to the subject list on this same page
  function exploreSubjects() {
    document.getElementById("subjects").scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="landing">
      {/* 1. Welcome section */}
      <section className="hero-band">
        <div className="container hero">
          <div className="hero-text">
            {user && <p className="welcome-back">Welcome back, {user.name}.</p>}
            <h1>Daily quiz, better marks. Start practising today!</h1>
            <p className="lead">
              QuizHub is a quiz and exam practice platform for students. Timed tests, instant
              scores and a full answer review.
            </p>
            <div className="btn-row">
              <button className="btn btn-primary btn-large" onClick={() => onNavigate("subjects")}>
                {playIcon} Play now
              </button>
              <button className="btn btn-large" onClick={exploreSubjects}>
                Explore subjects
              </button>
            </div>
          </div>
          <FlagArt />
        </div>
      </section>

      <div className="container landing-body">
        {/* 2. Choose a subject */}
        <section id="subjects" className="choose">
          <div className="choose-panel">
            <h2>Choose a subject</h2>
            <p>Pick a category, then choose an Easy, Medium or Hard quiz.</p>
          </div>

          <ul className="choose-list">
            {categories.map((cat, index) => {
              // How many quizzes are in this category
              const count = quizzes.filter((quiz) => quiz.category === cat.id).length;
              return (
                <li key={cat.id}>
                  <button className="choose-row" onClick={() => onOpenCategory(cat.id)}>
                    <span className={"choose-icon color-" + index} aria-hidden="true">
                      {cat.icon}
                    </span>
                    <span className="choose-name">
                      {cat.name}
                      <small>
                        {cat.description} {count} quizzes.
                      </small>
                    </span>
                    <span className="choose-start">Start now {arrowIcon}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* 3. Popular quizzes */}
        <section>
          <div className="section-head section-head-row">
            <div>
              <h2>Popular quizzes</h2>
              <p className="muted">Most students start with one of these.</p>
            </div>
            <button className="btn" onClick={() => onNavigate("subjects")}>
              See all subjects
            </button>
          </div>
          <div className="quiz-grid">
            {quizzes
              .filter((quiz) => quiz.popular)
              .map((quiz) => (
                <QuizCard key={quiz.id} quiz={quiz} onSelect={() => onSelectQuiz(quiz)} />
              ))}
          </div>
        </section>

        {/* 4. Features: illustrated cards */}
        <section>
          <div className="section-head">
            <h2>Play, learn and improve</h2>
            <p className="muted">Check yourself, improve yourself.</p>
          </div>
          <div className="play-cards">
            {playCards.map((card) => (
              <article key={card.title} className="play-card">
                <div className="play-art">{card.art}</div>
                <h3>{card.title}</h3>
                <p className="muted">{card.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Results */}
        <section className="top-list">
          <div className="top-text">
            <h2>Be at the top of the list</h2>
            <p className="muted">
              Practise often, beat your best score and watch your results go up. Every attempt is
              saved on your dashboard.
            </p>
            <div className="btn-row">
              <button className="btn btn-primary" onClick={() => onNavigate("dashboard")}>
                Open my dashboard
              </button>
            </div>
          </div>
          <PodiumArt />
        </section>

        {/* 6. How it works (a real sequence, so it is a numbered list) */}
        <section className="how">
          <h2>Here's how it works</h2>
          <ol className="how-cards">
            {steps.map((step, index) => (
              <li key={step.title} className="how-card">
                <span className="how-number" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p className="muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 7. Quick facts */}
        <section className="facts">
          <h2>Practise with confidence</h2>
          <ul className="pills">
            {facts.map((fact) => (
              <li key={fact.label} className={"pill " + fact.color}>
                <span className="pill-dot" aria-hidden="true" />
                <span>
                  <strong>{fact.value}</strong>
                  {fact.label}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* 8. Sign-up box (hidden once logged in) */}
        {!user && (
          <section className="signup-band">
            <div>
              <h2>Create your free account</h2>
              <p>Sign up to keep your name on your results.</p>
              <div className="btn-row">
                <button className="btn btn-primary" onClick={() => onNavigate("signup")}>
                  Sign up
                </button>
                <button className="btn" onClick={() => onNavigate("login")}>
                  Log in
                </button>
              </div>
            </div>
            <div className="signup-art">
              <StudentCoin />
            </div>
          </section>
        )}
      </div>

      <Footer onNavigate={onNavigate} onOpenCategory={onOpenCategory} />
    </div>
  );
}

export default Landing;
