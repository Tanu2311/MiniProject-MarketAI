import React, { useState } from "react";
import { Settings as SettingsIcon, User, Bell, Palette, Save } from "lucide-react";

function Settings() {
  const savedSettings = JSON.parse(
    localStorage.getItem("dashboardSettings") || "{}"
  );

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [name, setName] = useState(savedSettings.name || user.name || "");
  const [email, setEmail] = useState(savedSettings.email || user.email || "");
  const [theme, setTheme] = useState(savedSettings.theme || "dark");
  const [notifications, setNotifications] = useState(
    savedSettings.notifications ?? true
  );
  const [message, setMessage] = useState("");

  const saveSettings = () => {
    const settings = {
      name,
      email,
      theme,
      notifications,
    };

    localStorage.setItem("dashboardSettings", JSON.stringify(settings));

    document.body.classList.toggle("light-theme", theme === "light");

    setMessage("Settings saved successfully!");
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your account and dashboard preferences.</p>
        </div>

        <SettingsIcon size={30} color="#f97316" />
      </div>

      <div className="settings-card">
        <div className="settings-section-title">
          <User color="#f97316" />
          <h2>Profile Settings</h2>
        </div>

        <label>Full Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
        />

        <label>Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />
      </div>

      <div className="settings-card">
        <div className="settings-section-title">
          <Palette color="#f97316" />
          <h2>Appearance</h2>
        </div>

        <label>Dashboard Theme</label>

        <select
          value={theme}
          onChange={(e) => {
            setTheme(e.target.value);
            setMessage("");
          }}
        >
          <option value="dark">Dark Theme</option>
          <option value="light">Light Theme</option>
        </select>

        <p className="settings-description">
          Choose your preferred dashboard appearance.
        </p>
      </div>

      <div className="settings-card">
        <div className="settings-section-title">
          <Bell color="#f97316" />
          <h2>Notifications</h2>
        </div>

        <div className="settings-toggle-row">
          <div>
            <h3>Enable Notifications</h3>
            <p>Receive dashboard notification preferences.</p>
          </div>

          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => {
              setNotifications(e.target.checked);
              setMessage("");
            }}
          />
        </div>
      </div>

      <button className="settings-save-btn" onClick={saveSettings}>
        <Save size={18} />
        Save Settings
      </button>

      {message && <p className="settings-success">{message}</p>}
    </div>
  );
}

export default Settings;
