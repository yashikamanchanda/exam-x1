import { useState } from "react";
import { getAttemptsFor, getStats, getBadge } from "../utils.js";

// Left sidebar shown after logging in: user information and links to every page.
// On phones it becomes a bar at the top with a Menu button.

// Simple line icons for the menu (SVG path drawings)
const icons = {
  dashboard: "M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z",
  knowledge: "M12 3v18M3 12h18M5 5l14 14M19 5L5 19",
  focus: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1",
  courses: "M3 5h18v14H3zM7 9h10M7 13h7",
  calendar: "M4 5h16v16H4zM8 3v4M16 3v4M4 10h16",
  bookmarks: "M6 3h12v18l-6-4-6 4z",
  analytics: "M4 20V4M4 20h17M8 16l4-5 3 2 5-7",
  research: "M10 18a8 8 0 1 1 5.3-14M16 16l5 5M10 6v5l3 2",
  subjects: "M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4zM20 5h-4a2 2 0 0 0-2 2",
  leaderboard: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4",
  resources: "M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5",
  profile: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01",
  categories: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  practice: "M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3",
  daily: "M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4l-5.3 3 1.2-6-4.5-4.1 6-.7z",
  performance: "M4 20h16M6 16l4-5 3 3 5-7",
  history: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  achievements: "M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM9 14l-2 7 5-3 5 3-2-7",
  feedback: "M4 5h16v11H9l-5 4z",
  contact: "M3 6h18v12H3zM3 6l9 7 9-7",
  admin: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  logout: "M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10",
};

function Icon({ name }) {
  return (
    <svg className="side-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

// The links are put into groups, each with a small heading
const groups = [
  {
    title: "Learn",
    links: [
      { screen: "dashboard", label: "Dashboard" },
      { screen: "categories", label: "Categories" },
      { screen: "subjects", label: "Quizzes and exams" },
      { screen: "practice", label: "Practice mode" },
      { screen: "daily", label: "Daily challenge" },
      { screen: "courses", label: "Courses & subjects" },
      { screen: "knowledge", label: "Knowledge map" },
      { screen: "focus", label: "Focus arena" },
      { screen: "research", label: "Research library" },
      { screen: "resources", label: "Study materials" },
    ],
  },
  {
    title: "Progress",
    links: [
      { screen: "performance", label: "Quiz performance" },
      { screen: "analytics", label: "Learning analytics" },
      { screen: "calendar", label: "Academic calendar" },
      { screen: "bookmarks", label: "Bookmarks" },
      { screen: "history", label: "Exam history" },
      { screen: "achievements", label: "Achievements" },
      { screen: "leaderboard", label: "Leaderboard" },
    ],
  },
  {
    title: "Account",
    links: [
      { screen: "profile", label: "Profile and settings" },
      { screen: "feedback", label: "Feedback" },
      { screen: "help", label: "Help and FAQ" },
      { screen: "contact", label: "Contact support" },
    ],
  },
];

// Only admins see this group
const adminGroup = {
  title: "Admin",
  links: [{ screen: "admin", label: "Admin panel" }],
};

// "Priya Sharma" becomes "PS"
function getInitials(name) {
  const parts = name.trim().split(" ");
  let initials = parts[0].charAt(0);
  if (parts.length > 1) initials += parts[parts.length - 1].charAt(0);
  return initials.toUpperCase();
}

function Sidebar({ user, currentScreen, onNavigate, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const stats = getStats(getAttemptsFor(user.email));
  const shownGroups = user.role === "admin" ? groups.concat([adminGroup]) : groups;

  function go(screen) {
    setMenuOpen(false);
    onNavigate(screen);
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <button className="logo light" onClick={() => go("dashboard")}>
          <span className="logo-mark" aria-hidden="true" />
          QuizHub
        </button>
        <button
          className="side-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="side-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      <div id="side-menu" className={menuOpen ? "side-body open" : "side-body"}>
        {/* User information */}
        <div className="user-card">
          <span className="avatar" aria-hidden="true">
            {getInitials(user.name)}
          </span>
          <div className="user-info">
            <p className="user-name">{user.name}</p>
            <p className="user-course">
              {user.course}, {user.year}
            </p>
          </div>
          <p className="user-stats">
            {getBadge(stats.points)} · {stats.points} points
          </p>
        </div>

        {/* Page links, one list per group */}
        <nav aria-label="Main">
          {shownGroups.map((group) => (
            <div key={group.title} className="side-group">
              <p className="side-group-title">{group.title}</p>
              <ul className="side-nav">
                {group.links.map((link) => (
                  <li key={link.screen}>
                    <button
                      className={currentScreen === link.screen ? "side-link active" : "side-link"}
                      aria-current={currentScreen === link.screen ? "page" : undefined}
                      onClick={() => go(link.screen)}
                    >
                      <Icon name={link.screen} />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <button className="side-link logout" onClick={onLogout}>
          <Icon name="logout" />
          Log out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
