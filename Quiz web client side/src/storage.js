// Data for the newer pages, saved in the browser with localStorage:
// quizzes added by the admin, daily challenge results, settings and feedback.

import { quizzes } from "./data/questions.js";

const CUSTOM_QUIZZES_KEY = "quizhubCustomQuizzes";
const DAILY_KEY = "quizhubDaily";
const SETTINGS_KEY = "quizhubSettings";
const FEEDBACK_KEY = "quizFeedback";
const MESSAGES_KEY = "quizMessages";

// ----- Two small helpers used by everything below -----
// localStorage can fail (for example in private mode), so we use try/catch

// Reads a saved list, or gives back an empty list
export function readList(key) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.log("Could not read " + key + ":", error);
    return [];
  }
}

export function saveList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch (error) {
    console.log("Could not save " + key + ":", error);
  }
}

// ----- Dates -----

// Turns a Date into "2026-10-25". Text in this format can be compared with < and >.
export function toDateKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return date.getFullYear() + "-" + month + "-" + day;
}

// Turns "2026-10-25" into a readable date like "Sun, 25 Oct 2026"
export function formatDateKey(dateKey) {
  const parts = dateKey.split("-");
  const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  return date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

// ----- Quizzes (built-in ones plus the ones the admin added) -----

export function getCustomQuizzes() {
  return readList(CUSTOM_QUIZZES_KEY);
}

export function getAllQuizzes() {
  return quizzes.concat(getCustomQuizzes());
}

export function addCustomQuiz(quiz) {
  const list = getCustomQuizzes();
  list.push(quiz);
  saveList(CUSTOM_QUIZZES_KEY, list);
}

export function deleteCustomQuiz(quizId) {
  saveList(CUSTOM_QUIZZES_KEY, getCustomQuizzes().filter((quiz) => quiz.id !== quizId));
}

// History saves the quiz title, so this finds a quiz from its title
export function findQuizByTitle(title) {
  return getAllQuizzes().find((quiz) => quiz.title === title) || null;
}

// ----- Daily challenge -----

export const DAILY_QUESTION_COUNT = 5;

// Picks today's questions. Everyone gets the same questions all day,
// and new ones the next day.
export function getDailyQuestions() {
  // Put every question from every built-in quiz into one long list
  const all = [];
  for (let i = 0; i < quizzes.length; i++) {
    for (let j = 0; j < quizzes[i].questions.length; j++) {
      all.push({ ...quizzes[i].questions[j], quizTitle: quizzes[i].title });
    }
  }

  // A number that is different for every day of the year
  const today = new Date();
  const dayNumber = today.getFullYear() * 400 + today.getMonth() * 31 + today.getDate();

  const picked = [];
  for (let i = 0; i < DAILY_QUESTION_COUNT; i++) {
    // Big jumps through the list, so the questions come from different quizzes
    const index = (dayNumber * 7 + i * 13) % all.length;
    picked.push(all[index]);
  }
  return picked;
}

// Today's saved result for one student, or null if not done yet
export function getTodaysDaily(email) {
  const today = toDateKey(new Date());
  return readList(DAILY_KEY).find((item) => item.email === email && item.date === today) || null;
}

export function saveDailyResult(email, correct, total) {
  const list = readList(DAILY_KEY);
  list.push({ email: email, date: toDateKey(new Date()), correct: correct, total: total });
  saveList(DAILY_KEY, list);
}

// How many days in a row the student has done the daily challenge
export function getDailyStreak(email) {
  const doneDates = readList(DAILY_KEY)
    .filter((item) => item.email === email)
    .map((item) => item.date);

  let streak = 0;
  const day = new Date();
  // If today is not done yet, the streak can still continue, so start from yesterday
  if (!doneDates.includes(toDateKey(day))) {
    day.setDate(day.getDate() - 1);
  }
  while (doneDates.includes(toDateKey(day))) {
    streak++;
    day.setDate(day.getDate() - 1);
  }
  return streak;
}

export function getDailyCount(email) {
  return readList(DAILY_KEY).filter((item) => item.email === email).length;
}

// ----- Settings (colour theme) -----

export const THEMES = [
  { id: "teal", name: "Teal" },
  { id: "blue", name: "Blue" },
  { id: "purple", name: "Purple" },
];

const DEFAULT_SETTINGS = {
  theme: "teal",
};

export function getSettings(email) {
  const saved = readList(SETTINGS_KEY).find((item) => item.email === email);
  // Start from the defaults, then copy the saved choices on top
  return { ...DEFAULT_SETTINGS, ...saved };
}

export function saveSettings(email, settings) {
  const others = readList(SETTINGS_KEY).filter((item) => item.email !== email);
  others.push({ ...settings, email: email });
  saveList(SETTINGS_KEY, others);
}

// Changes the colours. index.css has one set of colours for each theme.
export function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

// ----- Feedback and contact messages -----

export function getFeedback() {
  return readList(FEEDBACK_KEY);
}

export function addFeedback(feedback) {
  const list = getFeedback();
  list.unshift(feedback); // newest first
  saveList(FEEDBACK_KEY, list);
}

export function getMessages() {
  return readList(MESSAGES_KEY);
}

export function addMessage(message) {
  const list = getMessages();
  list.push(message);
  saveList(MESSAGES_KEY, list);
}
