// Login and sign-up using the browser's localStorage.
//
// How passwords are kept safe:
// We never save the password itself. We add a random "salt" to it and turn it
// into a SHA-256 hash (a long code that cannot be turned back into the password).
// At login we hash what the user typed in the same way and compare the two hashes.
//
// This is still a demo: a real website must check passwords on a server.
// crypto.subtle only works on https:// or localhost.

const USERS_KEY = "quizhubUsers";
const SESSION_KEY = "quizhubSession";

export const COURSES = ["B.Tech CSE", "B.Tech IT", "B.Tech ECE", "B.Tech EE", "B.Tech ME", "B.Tech Civil", "Other"];
export const YEARS = ["1st year", "2nd year", "3rd year", "4th year"];

// This account is created automatically, so the teacher can try the app quickly
export const DEMO_USER = {
  name: "Demo Student",
  email: "demo@quizhub.com",
  password: "demo1234",
  course: "B.Tech CSE",
  year: "1st year",
  college: "QuizHub Institute of Technology",
};

// Admin account for the Admin panel. Only accounts with role "admin" can open it.
export const ADMIN_USER = {
  name: "QuizHub Admin",
  email: "admin@quizhub.com",
  password: "admin1234",
  course: "Other",
  year: "4th year",
  college: "QuizHub Institute of Technology",
  role: "admin",
};

// ----- Checking what the user typed -----

export function checkEmail(email) {
  // Simple pattern: something@something.something
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return "Enter a valid email, like name@example.com.";
  }
  return "";
}

export function checkPassword(password) {
  if (password.length < 8) return "Password must be at least 8 characters.";
  if (!/[A-Za-z]/.test(password)) return "Password must contain at least one letter.";
  if (!/[0-9]/.test(password)) return "Password must contain at least one number.";
  return "";
}

// ----- Hashing -----

// Turns bytes into a hex string, for example [255, 1] becomes "ff01"
function toHex(bytes) {
  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function makeSalt() {
  return toHex(crypto.getRandomValues(new Uint8Array(16)));
}

// async because the browser does the hashing in the background
async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(salt + password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return toHex(new Uint8Array(hashBuffer));
}

// ----- Reading and saving the list of users -----

function loadUsers() {
  try {
    const saved = localStorage.getItem(USERS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.log("Could not read users:", error);
    return [];
  }
}

function saveUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (error) {
    console.log("Could not save users:", error);
  }
}

function findUser(email) {
  const users = loadUsers();
  const wanted = email.trim().toLowerCase();
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === wanted) return users[i];
  }
  return null;
}

// A copy of the user without the salt and hash, safe to pass around the app
function publicUser(user) {
  return {
    name: user.name,
    email: user.email,
    course: user.course,
    year: user.year,
    college: user.college,
    createdAt: user.createdAt,
    // Older accounts have no role saved, so they count as students
    role: user.role || "student",
  };
}

// The display name for an email (used by the leaderboard), or null
export function getUserName(email) {
  const user = findUser(email);
  return user ? user.name : null;
}

// Every account without passwords, for the Admin panel
export function getAllUsers() {
  return loadUsers().map((user) => publicUser(user));
}

// ----- Sign up, log in, profile -----

// Returns { error: "message" } or { user: {...} }
export async function registerUser(details) {
  const email = details.email.trim().toLowerCase();

  if (findUser(email)) {
    return { error: "An account with this email already exists. Log in instead." };
  }

  const salt = makeSalt();
  const passwordHash = await hashPassword(details.password, salt);

  const newUser = {
    name: details.name.trim(),
    email: email,
    course: details.course,
    year: details.year,
    college: details.college.trim(),
    // The sign-up form never sends a role, so new accounts are always students
    role: details.role || "student",
    salt: salt,
    passwordHash: passwordHash,
    createdAt: new Date().toISOString(),
  };

  // Check again after hashing, in case the same email was saved while we waited
  if (findUser(email)) {
    return { error: "An account with this email already exists. Log in instead." };
  }

  const users = loadUsers();
  users.push(newUser);
  saveUsers(users);
  return { user: publicUser(newUser) };
}

// Returns the user if the email and password match, otherwise null
export async function checkLogin(email, password) {
  const user = findUser(email);
  if (!user) return null;

  const typedHash = await hashPassword(password, user.salt);
  return typedHash === user.passwordHash ? publicUser(user) : null;
}

// Creates the demo student and the admin account the first time the app opens
export async function ensureDemoUser() {
  if (!findUser(DEMO_USER.email)) {
    await registerUser(DEMO_USER);
  }
  if (!findUser(ADMIN_USER.email)) {
    await registerUser(ADMIN_USER);
  }
}

// Saves new profile details. Email cannot be changed.
export function updateUser(email, changes) {
  const users = loadUsers();
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      users[i].name = changes.name.trim();
      users[i].course = changes.course;
      users[i].year = changes.year;
      users[i].college = changes.college.trim();
      saveUsers(users);
      return publicUser(users[i]);
    }
  }
  return null;
}

// Returns an error message, or "" when the password was changed
export async function changePassword(email, currentPassword, newPassword) {
  const users = loadUsers();
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      const currentHash = await hashPassword(currentPassword, users[i].salt);
      if (currentHash !== users[i].passwordHash) {
        return "Your current password is wrong.";
      }
      users[i].salt = makeSalt();
      users[i].passwordHash = await hashPassword(newPassword, users[i].salt);
      saveUsers(users);
      return "";
    }
  }
  return "Account not found.";
}

// ----- Who is logged in -----
// "Remember me" on: saved in localStorage (stays after closing the browser).
// "Remember me" off: saved in sessionStorage (cleared when the tab closes).

export function startSession(email, remember) {
  try {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    if (remember) {
      localStorage.setItem(SESSION_KEY, email);
    } else {
      sessionStorage.setItem(SESSION_KEY, email);
    }
  } catch (error) {
    console.log("Could not save login:", error);
  }
}

export function getSessionUser() {
  try {
    const email = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
    if (!email) return null;
    const user = findUser(email);
    return user ? publicUser(user) : null;
  } catch (error) {
    return null;
  }
}

export function endSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.log("Could not log out:", error);
  }
}
