// Top bar for visitors who are not logged in.
// After logging in, the Sidebar is used instead.

function Navbar({ currentScreen, onNavigate }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button className="logo" onClick={() => onNavigate("home")}>
          <span className="logo-mark" aria-hidden="true" />
          QuizHub
        </button>

        <nav className="nav-links">
          <button
            className={currentScreen === "categories" ? "nav-link active" : "nav-link"}
            onClick={() => onNavigate("categories")}
          >
            Categories
          </button>
          <button
            className={currentScreen === "help" ? "nav-link active" : "nav-link"}
            onClick={() => onNavigate("help")}
          >
            Help
          </button>
          <button
            className={currentScreen === "contact" ? "nav-link active" : "nav-link"}
            onClick={() => onNavigate("contact")}
          >
            Contact
          </button>
          <button
            className={currentScreen === "login" ? "nav-link active" : "nav-link"}
            onClick={() => onNavigate("login")}
          >
            Log in
          </button>
          <button className="btn btn-primary nav-signup" onClick={() => onNavigate("signup")}>
            Sign up
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
