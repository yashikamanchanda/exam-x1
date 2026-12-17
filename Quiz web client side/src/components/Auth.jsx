import { useState } from "react";
import {
  registerUser,
  checkLogin,
  checkEmail,
  checkPassword,
  startSession,
  DEMO_USER,
  ADMIN_USER,
  COURSES,
  YEARS,
} from "../auth.js";

// Login and registration page.
// mode is "login" or "signup". Sign-up shows extra fields.
// notice is an optional message, for example "Log in to continue."

function Auth({ mode, onSwitchMode, onLoggedIn, notice }) {
  const isSignup = mode === "signup";

  // One object holds every field, so we need only one useState
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    course: COURSES[0],
    year: YEARS[0],
    college: "",
    remember: true,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  // Updates one field. [field] means "the property whose name is in field".
  function update(field, value) {
    setForm({ ...form, [field]: value });
  }

  function validate() {
    const newErrors = {};

    if (isSignup && form.name.trim().length < 2) {
      newErrors.name = "Enter your full name (at least 2 letters).";
    }

    const emailProblem = checkEmail(form.email);
    if (emailProblem) newErrors.email = emailProblem;

    if (isSignup) {
      const passwordProblem = checkPassword(form.password);
      if (passwordProblem) newErrors.password = passwordProblem;
      if (form.confirm !== form.password) newErrors.confirm = "The two passwords do not match.";
    } else if (form.password.length === 0) {
      newErrors.password = "Enter your password.";
    }

    return newErrors;
  }

  // async because hashing the password takes a moment
  async function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    setFormError("");

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setBusy(true);

    if (isSignup) {
      const answer = await registerUser(form);
      setBusy(false);
      if (answer.error) {
        setFormError(answer.error);
        return;
      }
      startSession(answer.user.email, form.remember);
      onLoggedIn(answer.user);
    } else {
      const user = await checkLogin(form.email, form.password);
      setBusy(false);
      if (!user) {
        // Same message for a wrong email or a wrong password, so nobody can guess which emails exist
        setFormError("Email or password is wrong. Check them and try again.");
        return;
      }
      startSession(user.email, form.remember);
      onLoggedIn(user);
    }
  }

  function switchMode() {
    setErrors({});
    setFormError("");
    onSwitchMode(isSignup ? "login" : "signup");
  }

  // Small helper so each field is written once
  function errorFor(field) {
    return errors[field] ? (
      <p className="field-error" id={field + "-error"}>
        {errors[field]}
      </p>
    ) : null;
  }

  return (
    <section className="auth-page">
      <div className="card auth-card">
        <h1>{isSignup ? "Create your account" : "Log in"}</h1>
        <p className="muted">
          {isSignup
            ? "Save your results, see your dashboard and join the leaderboard."
            : "Welcome back. Log in to continue practising."}
        </p>

        {notice && <p className="notice">{notice}</p>}

        {/* noValidate turns off the browser's own checks so our JavaScript checks run */}
        <form onSubmit={handleSubmit} noValidate>
          {isSignup && (
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                aria-invalid={errors.name ? "true" : "false"}
                aria-describedby="name-error"
              />
              {errorFor("name")}
            </div>
          )}

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby="email-error"
            />
            {errorFor("email")}
          </div>

          {isSignup && (
            <div className="field-row">
              <div className="field">
                <label htmlFor="course">Course</label>
                <select id="course" value={form.course} onChange={(e) => update("course", e.target.value)}>
                  {COURSES.map((course) => (
                    <option key={course}>{course}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="year">Year</label>
                <select id="year" value={form.year} onChange={(e) => update("year", e.target.value)}>
                  {YEARS.map((year) => (
                    <option key={year}>{year}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {isSignup && (
            <div className="field">
              <label htmlFor="college">
                College <span className="optional">(optional)</span>
              </label>
              <input
                id="college"
                type="text"
                value={form.college}
                onChange={(e) => update("college", e.target.value)}
              />
            </div>
          )}

          <div className="field">
            <label htmlFor="password">Password</label>
            <div className="password-box">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete={isSignup ? "new-password" : "current-password"}
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
                aria-invalid={errors.password ? "true" : "false"}
                aria-describedby="password-error password-hint"
              />
              <button
                type="button"
                className="show-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-pressed={showPassword}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {isSignup && !errors.password && (
              <p className="hint" id="password-hint">
                At least 8 characters, with a letter and a number.
              </p>
            )}
            {errorFor("password")}
          </div>

          {isSignup && (
            <div className="field">
              <label htmlFor="confirm">Confirm password</label>
              <input
                id="confirm"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={form.confirm}
                onChange={(e) => update("confirm", e.target.value)}
                aria-invalid={errors.confirm ? "true" : "false"}
                aria-describedby="confirm-error"
              />
              {errorFor("confirm")}
            </div>
          )}

          <label className="check">
            <input
              type="checkbox"
              checked={form.remember}
              onChange={(e) => update("remember", e.target.checked)}
            />
            Keep me logged in on this computer
          </label>

          {formError && (
            <p className="form-error" role="alert">
              {formError}
            </p>
          )}

          <button type="submit" className="btn btn-primary auth-submit" disabled={busy}>
            {busy ? "Please wait..." : isSignup ? "Create account" : "Log in"}
          </button>
        </form>

        <p className="auth-switch">
          {isSignup ? "Already have an account?" : "New to QuizHub?"}{" "}
          <button type="button" className="link-btn" onClick={switchMode}>
            {isSignup ? "Log in" : "Create an account"}
          </button>
        </p>

        {!isSignup && (
          <div className="demo-box">
            <p>
              <strong>Demo account</strong>
            </p>
            <p>
              Email: {DEMO_USER.email}
              <br />
              Password: {DEMO_USER.password}
            </p>
            <p>
              <strong>Admin account</strong>
            </p>
            <p>
              Email: {ADMIN_USER.email}
              <br />
              Password: {ADMIN_USER.password}
            </p>
          </div>
        )}

        <p className="muted small">
          Accounts are saved in this browser. Passwords are stored as SHA-256 hashes, never as
          plain text.
        </p>
      </div>
    </section>
  );
}

export default Auth;
