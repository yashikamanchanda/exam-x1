# Quiz and Exam Platform (React)

A quiz and exam practice website built with React, JavaScript, HTML and CSS. Students pick a subject, take a timed multiple-choice exam, see their score with a full answer review, and track their progress on a dashboard and leaderboard.

## How to run

You need [Node.js](https://nodejs.org) installed.

```bash
npm install     # first time only, downloads React and Vite
npm run dev     # starts the app, open the link it prints
```

`npm run build` makes a production copy in the `dist` folder.

Demo logins (created automatically the first time the app opens):

- Student: `demo@quizhub.com` / `demo1234`
- Admin: `admin@quizhub.com` / `admin1234` (only this account sees the Admin panel)

Visitors see Home, Login, Sign up, Categories, Help and Contact with the top navbar. After logging in, every page opens inside the **sidebar layout**, grouped into Learn, Progress and Account. The sidebar hides during an exam.

## The 22 pages

| # | Page | Where | File |
|---|------|-------|------|
| 1 | Home | Website | `Landing.jsx`, `Footer.jsx`, `Illustrations.jsx` |
| 2 | Login and registration | Website | `Auth.jsx`, `auth.js` |
| 3 | Student dashboard | Dashboard | `Dashboard.jsx` |
| 4 | Quiz selection (Quizzes and exams) | Dashboard | `Subjects.jsx`, `QuizCard.jsx` |
| 5 | Online examination | Dashboard | `Quiz.jsx`, `Timer.jsx`, `QuestionPalette.jsx`, `QuestionCard.jsx`, `Option.jsx` |
| 6 | Result | Dashboard | `Result.jsx`, `ReviewItem.jsx`, `ProgressRing.jsx` |
| 7 | Performance analysis | Dashboard | `Performance.jsx` |
| 8 | Admin panel | Dashboard (admin only) | `Admin.jsx`, `AdminQuizForm.jsx` |
| 9 | Profile and settings | Dashboard | `Profile.jsx` |
| 10 | Categories | Both | `Categories.jsx` |
| 11 | Exam instructions | Dashboard | `Instructions.jsx` |
| 12 | Question review | Inside the exam | `ReviewAnswers.jsx` |
| 13 | Exam submission confirmation | Inside the exam | `SubmitConfirm.jsx` |
| 14 | Exam history | Dashboard | `History.jsx` |
| 15 | Leaderboard | Dashboard | `Leaderboard.jsx` |
| 16 | Achievements and rewards | Dashboard | `Achievements.jsx` |
| 17 | Study materials | Dashboard | `Resources.jsx`, `data/resources.js` |
| 18 | Practice mode | Dashboard | `Practice.jsx` |
| 19 | Daily challenge | Dashboard | `DailyChallenge.jsx` |
| 20 | Feedback | Dashboard | `Feedback.jsx` |
| 21 | Help and FAQ | Both | `Help.jsx` |
| 22 | Contact support | Both | `Contact.jsx` |

The question review and confirmation pages are steps inside `Quiz.jsx`, so the timer keeps running while the student checks their answers.

## Folder structure

```
index.html              the single HTML page React draws into
src/
  main.jsx              starts React
  App.jsx               parent component, decides which page to show
  index.css             all the styling (colours and themes are at the top and bottom)
  utils.js              helpers: time format, scoring, history, stats, badges, leaderboard
  auth.js               sign up, log in, password hashing, sessions, profile, admin role
  storage.js            saved data for the newer pages: admin quizzes, daily challenge,
                        colour theme, feedback and messages
  data/
    questions.js        categories and all 16 quizzes (edit this to add quizzes)
    resources.js        notes, formulas, tips and links for the Study materials page
  components/           one file per page, plus the small parts listed in the table above
```

## How the components connect

```
App
├── Navbar            (visitors)
├── Sidebar           (logged-in students)
├── Landing ── QuizCard, Illustrations, Footer
├── Auth
├── Subjects ── QuizCard
├── Instructions
├── Quiz ── Timer ── ProgressRing
│        ├── QuestionPalette
│        └── QuestionCard ── Option
├── Result ── ProgressRing, ReviewItem
├── Dashboard
├── Leaderboard
├── Resources
├── Profile
└── Help
```

Data flows down through **props** (for example `App` passes the chosen quiz to `Quiz`). Changes flow up through **functions passed as props** (for example `Quiz` calls `onFinish(answers)` and `App` works out the result).

## Where data is saved

Everything is saved in the browser with `localStorage` (no server):

- `quizhubUsers`: every account (name, email, course, year, college, salt, password hash, date joined)
- `quizhubSession`: the email of the logged-in student. With "Keep me logged in" it goes in `localStorage`, otherwise in `sessionStorage` (cleared when the tab closes)
- `quizHistory`: every finished attempt, linked to the student's email
- `quizMessages`: messages sent from the Contact support page
- `quizFeedback`: ratings and messages from the Feedback page
- `quizhubCustomQuizzes`: quizzes added on the Admin panel
- `quizhubDaily`: daily challenge scores (used for the streak)
- `quizhubSettings`: each student's colour theme

### How login works

1. **Sign up:** the form is checked with JavaScript (name, valid email, password of 8+ characters with a letter and a number, both passwords match, email not already used). A random **salt** is added to the password and it is turned into a **SHA-256 hash** with the browser's `crypto.subtle`. Only the salt and hash are saved, never the password.
2. **Log in:** the app finds the account by email, hashes the typed password with the same salt, and compares the two hashes. A wrong email and a wrong password show the same message, so nobody can find out which emails have accounts.
3. **Profile:** students can edit their details and change their password (the current password is checked first).

This is still a demo. A real website must check passwords on a server, because anything in the browser can be read or changed with developer tools. `crypto.subtle` only works on `localhost` or `https://`. The leaderboard also shows five students marked "Demo" so it is never empty.

## React ideas used

- `useState` to remember things that change (current page, answers, time left, filters)
- `useEffect` to run the countdown timer
- `map()` and `filter()` to turn arrays into lists of components
- Conditional rendering with `&&` and `? :` to show one page at a time
- `key` to make a page start fresh when it is opened again
- Forms with validation (login, sign-up, contact)

## Adding a quiz

Open `src/data/questions.js`, copy one quiz object, and change the values. Or log in as the admin and use **Admin panel > Add a new quiz**. `category` must be one of `cs`, `math`, `gk` or `programming`, and `difficulty` is `Easy`, `Medium` or `Hard`. `correctAnswer` is the position of the right option, starting from 0.
