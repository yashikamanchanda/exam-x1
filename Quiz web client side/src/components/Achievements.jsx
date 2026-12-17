import { getAttemptsFor, getStats, getBadge, getNextBadge } from "../utils.js";
import { findQuizByTitle, getDailyCount, getDailyStreak } from "../storage.js";

// Achievements and rewards: badge progress and a list of milestones.
// Nothing extra is saved. Every achievement is worked out from the results.

function Achievements({ user }) {
  const attempts = getAttemptsFor(user.email);
  const stats = getStats(attempts);
  const dailyCount = getDailyCount(user.email);
  const streak = getDailyStreak(user.email);

  // How many different subjects the student has tried
  const subjectsTried = [];
  for (let i = 0; i < attempts.length; i++) {
    const quiz = findQuizByTitle(attempts[i].quiz);
    if (quiz && !subjectsTried.includes(quiz.category)) subjectsTried.push(quiz.category);
  }

  const achievements = [
    { title: "First steps", text: "Finish your first quiz.", done: stats.attempts >= 1 },
    { title: "First pass", text: "Pass any quiz.", done: stats.passed >= 1 },
    { title: "Getting going", text: "Finish 5 quizzes.", done: stats.attempts >= 5 },
    { title: "Quiz regular", text: "Finish 10 quizzes.", done: stats.attempts >= 10 },
    { title: "Perfect score", text: "Score 100% in any quiz.", done: stats.highest === 100 },
    { title: "Explorer", text: "Try a quiz in all 4 subjects.", done: subjectsTried.length >= 4 },
    { title: "Daily learner", text: "Finish a daily challenge.", done: dailyCount >= 1 },
    { title: "On a roll", text: "Do the daily challenge 3 days in a row.", done: streak >= 3 },
    { title: "Point collector", text: "Earn 100 points.", done: stats.points >= 100 },
    { title: "High scorer", text: "Earn 300 points.", done: stats.points >= 300 },
  ];
  const earned = achievements.filter((item) => item.done).length;

  // The next badge to unlock, or null for the top badge
  const nextBadge = getNextBadge(stats.points);

  return (
    <section>
      <div className="page-title">
        <h1>Achievements and rewards</h1>
        <p className="muted">
          You have earned {earned} of {achievements.length} achievements.
        </p>
      </div>

      <div className="card">
        <h2 className="card-heading">Your badge</h2>
        <p>
          <span className="badge-pill">{getBadge(stats.points)}</span> with <strong>{stats.points}</strong> points
        </p>
        {nextBadge ? (
          <>
            <div
              className="hbar-track badge-progress"
              role="progressbar"
              aria-valuenow={nextBadge.progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={"Progress to " + nextBadge.name}
            >
              <div className="hbar" style={{ width: nextBadge.progress + "%" }} />
            </div>
            <p className="muted small">
              {nextBadge.pointsNeeded} more points to unlock {nextBadge.name}.
            </p>
          </>
        ) : (
          <p className="form-success">You have the top badge. Well done.</p>
        )}
      </div>

      <div className="achievement-grid">
        {achievements.map((item) => (
          <article key={item.title} className={item.done ? "card achievement done" : "card achievement"}>
            <span className="achievement-icon" aria-hidden="true">
              {item.done ? "★" : "☆"}
            </span>
            <div>
              <h3>{item.title}</h3>
              <p className="muted small">{item.text}</p>
              <p className="small strong">{item.done ? "Earned" : "Not yet"}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Achievements;
