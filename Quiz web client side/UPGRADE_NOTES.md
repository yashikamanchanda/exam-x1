# QuizHub — University Learning OS Upgrade

## Added in this upgrade
- Student command-center dashboard with saved focus time, weekly goal progress, quiz summary, calendar preview and learning shortcuts.
- Focus Arena with focus / short break / long break modes, pause, resume, reset, subject/topic selection and completed-session persistence.
- Knowledge Map with topic mastery states and a 26-week activity heatmap.
- Courses & Subjects with module progress and bookmark actions.
- Academic Calendar with persistent personal events and deletion.
- Bookmarks for topics and resources.
- Learning Analytics using recorded focus sessions and quiz attempts.
- Research Library with Wikimedia topic summaries and OpenAlex scholarly-work search.
- Open Trivia Database question loading in Practice mode; the local question bank remains available as fallback.
- Lazy loading for the new academic workspace routes.
- Initial Jest unit tests for scoring, formatting, student statistics and badge thresholds.

## Run locally
```bash
npm install
npm run dev
```

## Tests and production build
```bash
npm test
npm run build
```

The source environment used for this upgrade could not complete dependency installation (the install command timed out and Vite was unavailable), so the Jest suite and production build have **not** been verified here. Run the commands above locally after dependency installation.

## Important implementation notes
- New academic records are stored in browser localStorage under a key scoped by the signed-in user's email. This is appropriate for a front-end prototype, not a secure multi-device production backend.
- Focus time is recorded when a focus timer completes. Hidden tabs do not advance the timer. Partial/interrupted-session recovery and cross-device sync still need a backend/session service.
- Wikimedia, OpenAlex and Open Trivia Database requests are real browser fetches and show error/empty states when unavailable.
- The existing authentication is still client-side localStorage demo authentication. A production university deployment needs server-side authentication, authorization and a database.
- The existing admin panel and quiz/exam flow are retained.
