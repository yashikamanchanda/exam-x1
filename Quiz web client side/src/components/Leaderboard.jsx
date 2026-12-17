import { buildLeaderboard, getBadge } from "../utils.js";
import { POINTS_PER_CORRECT } from "../data/questions.js";

// Leaderboard: top three on a podium, then a table of everyone

const MEDALS = ["gold", "silver", "bronze"];

function Leaderboard({ user }) {
  const rows = buildLeaderboard();
  const topThree = rows.slice(0, 3);

  // Show the podium as 2nd, 1st, 3rd so the winner stands in the middle
  const podiumOrder = [topThree[1], topThree[0], topThree[2]];

  return (
    <section>
      <div className="page-title">
        <h1>Leaderboard</h1>
        <p className="muted">
          Earn {POINTS_PER_CORRECT} points for every correct answer. Collect points to unlock
          badges.
        </p>
      </div>

      {/* Top performers podium */}
      <div className="podium">
        {podiumOrder.map((row) => {
          if (!row) return null;
          const place = rows.indexOf(row); // 0, 1 or 2
          return (
            <div key={row.name} className={"podium-step place-" + (place + 1)}>
              <span className={"medal " + MEDALS[place]}>{place + 1}</span>
              <p className="podium-name">{row.name}</p>
              <p className="podium-points">{row.points} points</p>
              <div className="podium-block" />
            </div>
          );
        })}
      </div>

      {/* Full rankings */}
      <div className="card">
        <h2 className="card-heading">Student rankings</h2>
        <div className="table-wrap">
          <table className="history-table rank-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Student</th>
                <th>Quizzes</th>
                <th>Highest score</th>
                <th>Points</th>
                <th>Badge</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row.email || row.name} className={row.email === user.email ? "me" : ""}>
                  <td>
                    <span className={index < 3 ? "rank " + MEDALS[index] : "rank"}>{index + 1}</span>
                  </td>
                  <td>
                    {row.name}
                    {row.demo && <span className="demo-tag">Demo</span>}
                    {row.email === user.email && <span className="you-tag">You</span>}
                  </td>
                  <td>{row.attempts}</td>
                  <td>{row.highest}%</td>
                  <td>
                    <strong>{row.points}</strong>
                  </td>
                  <td>
                    <span className="badge-pill">{getBadge(row.points)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* How badges work */}
      <div className="card">
        <h2 className="card-heading">Badges</h2>
        <ul className="badge-list">
          <li>
            <span className="badge-pill">Beginner</span> 0 to 49 points
          </li>
          <li>
            <span className="badge-pill">Learner</span> 50 to 149 points
          </li>
          <li>
            <span className="badge-pill">Achiever</span> 150 to 299 points
          </li>
          <li>
            <span className="badge-pill">Quiz master</span> 300 points or more
          </li>
        </ul>
        <p className="muted small">
          Rankings use results saved in this browser. Students marked Demo are examples so the
          board is never empty.
        </p>
      </div>
    </section>
  );
}

export default Leaderboard;
