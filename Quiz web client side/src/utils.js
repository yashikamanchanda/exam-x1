// Small helper functions used by more than one component

import { PASS_PERCENTAGE, POINTS_PER_CORRECT } from "./data/questions.js";
import { getUserName } from "./auth.js";

// Turns 125 into "02:05"
export function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}

// Turns 120 into "2 minutes" and 150 into "2 min 30 sec"
export function formatDuration(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (seconds === 0) return minutes + " minutes";
  return minutes + " min " + seconds + " sec";
}

// Compare each answer with the correct one and count them
export function calculateResult(quiz, answers) {
  let correct = 0;
  let wrong = 0;
  let skipped = 0;

  for (let i = 0; i < quiz.questions.length; i++) {
    if (answers[i] === null) {
      skipped++;
    } else if (answers[i] === quiz.questions[i].correctAnswer) {
      correct++;
    } else {
      wrong++;
    }
  }

  const total = quiz.questions.length;
  const percentage = Math.round((correct / total) * 100);

  return {
    correct,
    wrong,
    skipped,
    total,
    percentage,
    passed: percentage >= PASS_PERCENTAGE,
  };
}

// ----- History saved in the browser (localStorage) -----
// localStorage can fail (for example in private mode), so we use try/catch

const HISTORY_KEY = "quizHistory";

export function loadHistory() {
  try {
    const saved = localStorage.getItem(HISTORY_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.log("Could not read history:", error);
    return [];
  }
}

// user is the logged-in user. Attempts are linked to the email because names can change.
export function saveToHistory(quizTitle, result, user) {
  const history = loadHistory();

  // Newest attempt goes first
  history.unshift({
    date: new Date().toLocaleString(),
    quiz: quizTitle,
    student: user.name,
    email: user.email,
    correct: result.correct,
    total: result.total,
    percentage: result.percentage,
    passed: result.passed,
  });

  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    console.log("Could not save history:", error);
  }
}

// Highest percentage one student has scored on a quiz, or null if never attempted
export function getBestScore(quizTitle, email) {
  if (!email) return null;
  const history = loadHistory();
  let best = null;

  for (let i = 0; i < history.length; i++) {
    if (history[i].quiz === quizTitle && history[i].email === email) {
      if (best === null || history[i].percentage > best) {
        best = history[i].percentage;
      }
    }
  }
  return best;
}

// Only the attempts made by one student
export function getAttemptsFor(email) {
  return loadHistory().filter((attempt) => attempt.email === email);
}

// Deletes one student's attempts and keeps everyone else's
export function clearHistoryFor(email) {
  const others = loadHistory().filter((attempt) => attempt.email !== email);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(others));
  } catch (error) {
    console.log("Could not clear history:", error);
  }
}

// Deletes one attempt (used by the Admin panel). index is its place in loadHistory().
export function deleteAttemptAt(index) {
  const history = loadHistory();
  history.splice(index, 1);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    console.log("Could not delete attempt:", error);
  }
}

// ----- Dashboard and leaderboard numbers -----

// Works out total attempts, average, highest score and points from a list of attempts
export function getStats(attempts) {
  let totalPercent = 0;
  let highest = 0;
  let points = 0;
  let passed = 0;

  for (let i = 0; i < attempts.length; i++) {
    totalPercent += attempts[i].percentage;
    if (attempts[i].percentage > highest) highest = attempts[i].percentage;
    points += attempts[i].correct * POINTS_PER_CORRECT;
    if (attempts[i].passed) passed++;
  }

  return {
    attempts: attempts.length,
    average: attempts.length > 0 ? Math.round(totalPercent / attempts.length) : 0,
    highest: highest,
    points: points,
    passed: passed,
  };
}

// Badge name from total points
export function getBadge(points) {
  if (points >= 300) return "Quiz master";
  if (points >= 150) return "Achiever";
  if (points >= 50) return "Learner";
  return "Beginner";
}

// Points needed for each badge (the same numbers as getBadge above)
export const BADGE_LEVELS = [
  { name: "Beginner", points: 0 },
  { name: "Learner", points: 50 },
  { name: "Achiever", points: 150 },
  { name: "Quiz master", points: 300 },
];

// The next badge, how many points are still needed and how far along the student is (0 to 100).
// Returns null when the student already has the top badge.
export function getNextBadge(points) {
  for (let i = 1; i < BADGE_LEVELS.length; i++) {
    if (points < BADGE_LEVELS[i].points) {
      const start = BADGE_LEVELS[i - 1].points;
      const end = BADGE_LEVELS[i].points;
      return {
        name: BADGE_LEVELS[i].name,
        pointsNeeded: end - points,
        progress: Math.round(((points - start) / (end - start)) * 100),
      };
    }
  }
  return null;
}

// Demo students so the leaderboard is not empty on a new computer.
// They are always shown with a "Demo" tag.
const DEMO_STUDENTS = [
  { name: "Aarav Mehta", attempts: 9, highest: 100, points: 380 },
  { name: "Diya Patel", attempts: 7, highest: 100, points: 310 },
  { name: "Rohan Gupta", attempts: 6, highest: 80, points: 220 },
  { name: "Sneha Iyer", attempts: 4, highest: 80, points: 140 },
  { name: "Kabir Singh", attempts: 2, highest: 60, points: 60 },
];

// One row per student: real students from this browser plus the demo students,
// sorted by points (highest first)
export function buildLeaderboard() {
  const history = loadHistory();
  const rows = [];

  // Find every student email that has attempts
  const emails = [];
  for (let i = 0; i < history.length; i++) {
    const email = history[i].email;
    if (email && !emails.includes(email)) emails.push(email);
  }

  for (let i = 0; i < emails.length; i++) {
    const stats = getStats(getAttemptsFor(emails[i]));
    // Use the latest name from the account, in case the student changed it
    const name = getUserName(emails[i]) || emails[i];
    rows.push({ name: name, email: emails[i], attempts: stats.attempts, highest: stats.highest, points: stats.points, demo: false });
  }

  for (let i = 0; i < DEMO_STUDENTS.length; i++) {
    rows.push({ ...DEMO_STUDENTS[i], demo: true });
  }

  // sort() with a compare function: bigger points come first
  rows.sort((a, b) => b.points - a.points);
  return rows;
}
