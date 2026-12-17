import { useState, useEffect, lazy, Suspense } from "react";
import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Landing from "./components/Landing.jsx";
import Auth from "./components/Auth.jsx";
import Categories from "./components/Categories.jsx";
import Subjects from "./components/Subjects.jsx";
import Instructions from "./components/Instructions.jsx";
import Quiz from "./components/Quiz.jsx";
import Result from "./components/Result.jsx";
import Practice from "./components/Practice.jsx";
import DailyChallenge from "./components/DailyChallenge.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Performance from "./components/Performance.jsx";
import History from "./components/History.jsx";
import Achievements from "./components/Achievements.jsx";
import Leaderboard from "./components/Leaderboard.jsx";
import Resources from "./components/Resources.jsx";
import Profile from "./components/Profile.jsx";
import Feedback from "./components/Feedback.jsx";
import Help from "./components/Help.jsx";
import Contact from "./components/Contact.jsx";
import Admin from "./components/Admin.jsx";
const AcademicHub = lazy(() => import("./components/AcademicHub.jsx"));
import { calculateResult, saveToHistory } from "./utils.js";
import { getSessionUser, endSession, ensureDemoUser } from "./auth.js";
import { getSettings, applyTheme } from "./storage.js";

// App is the parent component. It remembers which screen is showing
// and passes data down to the other components using props.
//
// Visitors (not logged in) see: home, login, signup, categories, help, contact (with the top Navbar).
// Students (logged in) see every page inside the Sidebar layout.
// The admin also sees the Admin panel.

// Pages that need a logged-in student
const PROTECTED = [
  "dashboard",
  "subjects",
  "instructions",
  "quiz",
  "result",
  "practice",
  "daily",
  "performance",
  "history",
  "achievements",
  "leaderboard",
  "resources",
  "profile",
  "feedback",
  "admin",
  "knowledge", "focus", "courses", "calendar", "bookmarks", "analytics", "research",
];

function App() {
  const [screen, setScreen] = useState("home");
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  // Goes up by 1 each time a page is opened, so the page starts fresh (see key= below)
  const [visit, setVisit] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [timedOut, setTimedOut] = useState(false);
  // The logged-in user, or null. Read from the browser so a refresh keeps you logged in.
  const [user, setUser] = useState(getSessionUser());
  // Where to go after logging in, when a visitor clicked a page that needs an account
  const [pendingScreen, setPendingScreen] = useState(null);

  // Create the demo accounts once, when the app first opens
  useEffect(() => {
    ensureDemoUser();
  }, []);

  // Use the student's colour theme. Visitors get the normal teal theme.
  useEffect(() => {
    applyTheme(user ? getSettings(user.email).theme : "teal");
  }, [user]);

  function show(newScreen) {
    setScreen(newScreen);
    setVisit(visit + 1);
    window.scrollTo(0, 0);
  }

  // Used by every link and button that changes page
  function goTo(newScreen) {
    if (screen === "quiz") {
      const ok = window.confirm("Leave the quiz? Your answers will be lost.");
      if (!ok) return;
    }
    // Visitors must log in first. Remember where they wanted to go.
    if (!user && PROTECTED.includes(newScreen)) {
      setPendingScreen(newScreen);
      show("login");
      return;
    }
    if (newScreen === "subjects") setSelectedCategory("all");
    show(newScreen);
  }

  // Opens the Subjects page with one category already chosen
  function openCategory(categoryId) {
    setSelectedCategory(categoryId);
    if (!user) {
      setPendingScreen("subjects");
      show("login");
      return;
    }
    show("subjects");
  }

  function handleSelectQuiz(quiz) {
    setSelectedQuiz(quiz);
    if (!user) {
      setPendingScreen("instructions");
      show("login");
      return;
    }
    show("instructions");
  }

  // Auth calls this after a successful login or sign-up
  function handleLoggedIn(loggedInUser) {
    setUser(loggedInUser);
    show(pendingScreen || "dashboard");
    setPendingScreen(null);
  }

  function handleLogout() {
    if (screen === "quiz" && !window.confirm("Leave the quiz? Your answers will be lost.")) {
      return;
    }
    endSession();
    setUser(null);
    show("home");
  }

  // Quiz calls this when the user submits or the time runs out
  function handleFinishQuiz(finalAnswers, ranOutOfTime) {
    const quizResult = calculateResult(selectedQuiz, finalAnswers);
    setAnswers(finalAnswers);
    setResult(quizResult);
    setTimedOut(ranOutOfTime);
    saveToHistory(selectedQuiz.title, quizResult, user);
    show("result");
  }

  // ---------- Visitors: top navbar layout ----------
  if (!user) {
    // Any page that needs an account shows the login form instead
    const page = PROTECTED.includes(screen) ? "login" : screen;

    return (
      <>
        <Navbar currentScreen={page} onNavigate={goTo} />
        <main className={page === "home" ? "" : "container page"}>
          {page === "home" && (
            <Landing
              user={null}
              onNavigate={goTo}
              onSelectQuiz={handleSelectQuiz}
              onOpenCategory={openCategory}
            />
          )}

          {(page === "login" || page === "signup") && (
            <Auth
              key={page}
              mode={page}
              onSwitchMode={show}
              onLoggedIn={handleLoggedIn}
              notice={pendingScreen ? "Log in or create a free account to continue." : ""}
            />
          )}

          {page === "categories" && <Categories onOpenCategory={openCategory} />}

          {page === "help" && <Help onNavigate={goTo} />}

          {page === "contact" && <Contact key={visit} user={null} />}
        </main>
      </>
    );
  }

  // ---------- Students: sidebar layout ----------
  // home, login and signup are not used once logged in, so they show the dashboard.
  // Only an admin can open the Admin panel.
  let page = screen;
  if (["home", "login", "signup"].includes(screen)) page = "dashboard";
  if (screen === "admin" && user.role !== "admin") page = "dashboard";

  // During an exam the sidebar is hidden so the student can focus
  const focusMode = page === "quiz";

  return (
    <div className={focusMode ? "shell focus" : "shell"}>
      {!focusMode && (
        <Sidebar user={user} currentScreen={page} onNavigate={goTo} onLogout={handleLogout} />
      )}

      {focusMode && (
        <div className="focus-bar">
          <span className="logo">
            <span className="logo-mark" aria-hidden="true" />
            QuizHub
          </span>
          <span className="muted">Exam in progress, {user.name}</span>
        </div>
      )}

      <main className="shell-main">
        {page === "dashboard" && <Dashboard key={visit} user={user} onNavigate={goTo} />}

        {page === "categories" && <Categories onOpenCategory={openCategory} />}

        {page === "subjects" && (
          <Subjects
            key={visit}
            initialCategory={selectedCategory}
            email={user.email}
            onSelectQuiz={handleSelectQuiz}
          />
        )}

        {page === "instructions" && (
          <Instructions quiz={selectedQuiz} onBack={() => goTo("subjects")} onStart={() => show("quiz")} />
        )}

        {page === "quiz" && <Quiz quiz={selectedQuiz} onFinish={handleFinishQuiz} />}

        {page === "result" && (
          <Result
            quiz={selectedQuiz}
            answers={answers}
            result={result}
            timedOut={timedOut}
            onRetry={() => show("quiz")}
            onChooseAnother={() => goTo("subjects")}
            onDashboard={() => goTo("dashboard")}
          />
        )}

        {page === "practice" && <Practice key={visit} />}

        {page === "daily" && <DailyChallenge key={visit} user={user} />}

        {page === "performance" && <Performance user={user} onNavigate={goTo} />}

        {page === "history" && <History key={visit} user={user} onNavigate={goTo} />}

        {page === "achievements" && <Achievements user={user} />}

        {page === "leaderboard" && <Leaderboard user={user} />}

        {page === "resources" && <Resources onSelectQuiz={handleSelectQuiz} />}


        {page === "profile" && <Profile key={visit} user={user} onUserUpdated={setUser} />}

        {page === "feedback" && <Feedback key={visit} user={user} />}

        {page === "help" && <Help onNavigate={goTo} />}

        {page === "contact" && <Contact key={visit} user={user} />}

        {page === "admin" && <Admin key={visit} />}
        {["knowledge","focus","courses","calendar","bookmarks","analytics","research"].includes(page) && (
          <Suspense fallback={<div className="os-page"><p>Loading your learning workspace…</p></div>}>
            <AcademicHub key={page} screen={page} user={user} onNavigate={goTo} />
          </Suspense>
        )}
      </main>
    </div>
  );
}

export default App;
