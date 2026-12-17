import ProgressRing from "./ProgressRing.jsx";
import { formatTime } from "../utils.js";

// Shows the time left inside a ring that empties as time runs out.
// Turns coral in the last 20 seconds.

function Timer({ timeLeft, totalTime }) {
  const isRunningOut = timeLeft <= 20;
  const percentLeft = (timeLeft / totalTime) * 100;

  return (
    <div className={isRunningOut ? "timer warning" : "timer"}>
      <ProgressRing
        percent={percentLeft}
        size={84}
        stroke={7}
        color={isRunningOut ? "var(--accent)" : "var(--primary)"}
      >
        <span className="timer-value">{formatTime(timeLeft)}</span>
      </ProgressRing>
      <div>
        <p className="timer-label">Time left</p>
        <p className="timer-note">{isRunningOut ? "Hurry, almost out of time" : "Submits by itself at 00:00"}</p>
      </div>
    </div>
  );
}

export default Timer;
