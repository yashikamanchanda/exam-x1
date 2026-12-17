import { useState } from "react";
import { updateUser, changePassword, checkPassword, COURSES, YEARS } from "../auth.js";
import { getAttemptsFor, getStats, getBadge } from "../utils.js";
import { getSettings, saveSettings, applyTheme, THEMES } from "../storage.js";

// Profile and settings: account details, changing the password and the colour theme

function Profile({ user, onUserUpdated }) {
  // Copy of the details the user can edit
  const [details, setDetails] = useState({
    name: user.name,
    course: user.course,
    year: user.year,
    college: user.college || "",
  });
  const [detailsMessage, setDetailsMessage] = useState("");
  const [nameError, setNameError] = useState("");

  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [passwordError, setPasswordError] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  const [settings, setSettings] = useState(getSettings(user.email));
  const [settingsMessage, setSettingsMessage] = useState("");

  const stats = getStats(getAttemptsFor(user.email));
  const memberSince = new Date(user.createdAt).toLocaleDateString();

  function handleSaveDetails(event) {
    event.preventDefault();
    setDetailsMessage("");

    if (details.name.trim().length < 2) {
      setNameError("Enter your full name (at least 2 letters).");
      return;
    }
    setNameError("");

    const updated = updateUser(user.email, details);
    if (updated) {
      onUserUpdated(updated);
      setDetailsMessage("Profile saved.");
    }
  }

  async function handleChangePassword(event) {
    event.preventDefault();
    setPasswordMessage("");

    const problem = checkPassword(passwords.next);
    if (problem) {
      setPasswordError(problem);
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setPasswordError("The two new passwords do not match.");
      return;
    }

    const error = await changePassword(user.email, passwords.current, passwords.next);
    if (error) {
      setPasswordError(error);
      return;
    }
    setPasswordError("");
    setPasswords({ current: "", next: "", confirm: "" });
    setPasswordMessage("Password changed.");
  }

  function handleSaveSettings(event) {
    event.preventDefault();
    saveSettings(user.email, settings);
    applyTheme(settings.theme);
    setSettingsMessage("Settings saved.");
  }

  return (
    <section>
      <div className="page-title">
        <h1>Profile and settings</h1>
        <p className="muted">Your account details, password and colour theme.</p>
      </div>

      {/* Summary */}
      <div className="card profile-summary">
        <div>
          <p className="muted small">Email</p>
          <p className="strong">{user.email}</p>
        </div>
        <div>
          <p className="muted small">Member since</p>
          <p className="strong">{memberSince}</p>
        </div>
        <div>
          <p className="muted small">Quizzes attempted</p>
          <p className="strong">{stats.attempts}</p>
        </div>
        <div>
          <p className="muted small">Badge</p>
          <p className="strong">
            {getBadge(stats.points)} ({stats.points} points)
          </p>
        </div>
      </div>

      <div className="help-grid">
        {/* Edit details */}
        <form className="card" onSubmit={handleSaveDetails} noValidate>
          <h2 className="card-heading">Edit details</h2>

          <div className="profile-fields">
            <div className="field">
              <label htmlFor="p-name">Full name</label>
              <input
                id="p-name"
                type="text"
                value={details.name}
                onChange={(e) => setDetails({ ...details, name: e.target.value })}
                aria-invalid={nameError ? "true" : "false"}
              />
              {nameError && <p className="field-error">{nameError}</p>}
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="p-course">Course</label>
                <select
                  id="p-course"
                  value={details.course}
                  onChange={(e) => setDetails({ ...details, course: e.target.value })}
                >
                  {COURSES.map((course) => (
                    <option key={course}>{course}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="p-year">Year</label>
                <select
                  id="p-year"
                  value={details.year}
                  onChange={(e) => setDetails({ ...details, year: e.target.value })}
                >
                  {YEARS.map((year) => (
                    <option key={year}>{year}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="p-college">College</label>
              <input
                id="p-college"
                type="text"
                value={details.college}
                onChange={(e) => setDetails({ ...details, college: e.target.value })}
              />
            </div>

            {detailsMessage && (
              <p className="form-success" role="status">
                {detailsMessage}
              </p>
            )}

            <button type="submit" className="btn btn-primary">
              Save details
            </button>
          </div>
        </form>

        {/* Change password */}
        <form className="card" onSubmit={handleChangePassword} noValidate>
          <h2 className="card-heading">Change password</h2>

          <div className="profile-fields">
            <div className="field">
              <label htmlFor="p-current">Current password</label>
              <input
                id="p-current"
                type="password"
                autoComplete="current-password"
                value={passwords.current}
                onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="p-new">New password</label>
              <input
                id="p-new"
                type="password"
                autoComplete="new-password"
                value={passwords.next}
                onChange={(e) => setPasswords({ ...passwords, next: e.target.value })}
              />
              <p className="hint">At least 8 characters, with a letter and a number.</p>
            </div>
            <div className="field">
              <label htmlFor="p-confirm">Confirm new password</label>
              <input
                id="p-confirm"
                type="password"
                autoComplete="new-password"
                value={passwords.confirm}
                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
              />
            </div>

            {passwordError && (
              <p className="form-error" role="alert">
                {passwordError}
              </p>
            )}
            {passwordMessage && (
              <p className="form-success" role="status">
                {passwordMessage}
              </p>
            )}

            <button type="submit" className="btn btn-primary">
              Change password
            </button>
          </div>
        </form>
      </div>

      {/* Settings */}
      <form className="card" onSubmit={handleSaveSettings}>
        <h2 className="card-heading">Settings</h2>

        <fieldset className="field">
          <legend>Colour theme</legend>
          <div className="theme-choices">
            {THEMES.map((theme) => (
              <label key={theme.id} className="check">
                <input
                  type="radio"
                  name="theme"
                  checked={settings.theme === theme.id}
                  onChange={() => setSettings({ ...settings, theme: theme.id })}
                />
                <span className={"theme-dot " + theme.id} aria-hidden="true" />
                {theme.name}
              </label>
            ))}
          </div>
        </fieldset>

        {settingsMessage && (
          <p className="form-success" role="status">
            {settingsMessage}
          </p>
        )}

        <div className="btn-row">
          <button type="submit" className="btn btn-primary">
            Save settings
          </button>
        </div>
      </form>
    </section>
  );
}

export default Profile;
