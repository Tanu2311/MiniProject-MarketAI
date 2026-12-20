
import React, { useState } from "react";
import {
  TrendingUp, Users, Eye, MousePointerClick,
  Sparkles, Lightbulb, Target, Download,
  FileText, Settings, User, Bell, Shield,
  Save, RefreshCw
} from "lucide-react";

function Panel({ title, children }) {
  return (
    <div className="dark-panel module-panel">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

// SOCIAL ANALYTICS
export function SocialAnalytics() {
  const [platform, setPlatform] = useState("All Platforms");

  const stats = [
    ["Total Followers", "24.8K", "+12.5%", Users],
    ["Reach", "156.2K", "+18.4%", Eye],
    ["Engagement", "8.7K", "+9.2%", MousePointerClick],
    ["Growth Rate", "15.8%", "+4.5%", TrendingUp]
  ];

  return (
    <>
      <div className="dashboard-heading">
        <div>
          <h1>Social Analytics</h1>
          <p>Track your social media performance.</p>
        </div>

        <select value={platform} onChange={e => setPlatform(e.target.value)}>
          <option>All Platforms</option>
          <option>Instagram</option>
          <option>Facebook</option>
          <option>YouTube</option>
        </select>
      </div>

      <div className="dashboard-stats">
        {stats.map(([title, value, growth, Icon]) => (
          <div className="dark-stat-card" key={title}>
            <div className="stat-icon orange"><Icon /></div>
            <p>{title}</p>
            <h2>{value}</h2>
            <span className="growth-label">{growth} this month</span>
          </div>
        ))}
      </div>

      <Panel title={`${platform} Performance`}>
        <div className="analytics-bars">
          {[45, 70, 55, 90, 65, 100, 80].map((height, i) => (
            <div className="analytics-bar-item" key={i}>
              <div style={{ height: `${height}%` }} />
              <span>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</span>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Platform Distribution">
        <div className="platform-list">
          <p>Instagram <strong>45%</strong></p>
          <div className="progress-track"><div style={{width:"45%"}} /></div>

          <p>Facebook <strong>30%</strong></p>
          <div className="progress-track"><div style={{width:"30%"}} /></div>

          <p>YouTube <strong>25%</strong></p>
          <div className="progress-track"><div style={{width:"25%"}} /></div>
        </div>
      </Panel>
    </>
  );
}

// AI INSIGHTS
export function AIInsights() {
  const [goal, setGoal] = useState("Increase engagement");
  const [generated, setGenerated] = useState(false);

  const insights = [
    {
      title: "Best Posting Time",
      text: "Your audience may be more active between 6 PM and 9 PM.",
      icon: TrendingUp
    },
    {
      title: "Engagement Opportunity",
      text: "Try interactive polls and questions to encourage audience participation.",
      icon: Users
    },
    {
      title: "Campaign Improvement",
      text: "Compare campaign performance and allocate more budget to better-performing campaigns.",
      icon: Target
    }
  ];

  return (
    <>
      <div className="dashboard-heading">
        <div>
          <h1>AI Insights</h1>
          <p>Marketing suggestions and AI-powered recommendations.</p>
        </div>
      </div>

      <Panel title="Generate Marketing Recommendations">
        <p>Choose your marketing goal:</p>

        <select value={goal} onChange={e => {
          setGoal(e.target.value);
          setGenerated(false);
        }}>
          <option>Increase engagement</option>
          <option>Increase followers</option>
          <option>Generate leads</option>
          <option>Improve conversions</option>
        </select>

        <button className="orange-button" onClick={() => setGenerated(true)}>
          <Sparkles size={17} /> Generate Insights
        </button>

        {generated && (
          <div className="ai-result">
            <h3><Lightbulb size={18} /> Recommendations for: {goal}</h3>
            <p>
              Focus on consistent content, audience interaction, and tracking
              campaign performance. Review results weekly and improve your strategy.
            </p>
          </div>
        )}
      </Panel>

      <div className="module-card-grid">
        {insights.map(({title, text, icon: Icon}) => (
          <Panel title={title} key={title}>
            <Icon color="#ff7417" size={25} />
            <p>{text}</p>
          </Panel>
        ))}
      </div>
    </>
  );
}

// REPORTS
export function Reports() {
  const [period, setPeriod] = useState("This Month");

  const reports = [
    ["Campaign Performance", "Campaign budgets and status"],
    ["Social Media Report", "Reach, followers and engagement"],
    ["SEO Performance", "Website SEO checklist results"],
    ["Marketing Summary", "Overall marketing performance"]
  ];

  function downloadReport(title) {
    const content = [
      "MarketAI Marketing Report",
      `Report: ${title}`,
      `Period: ${period}`,
      `Generated: ${new Date().toLocaleDateString()}`,
      "",
      "This report was generated from the dashboard."
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${title.replaceAll(" ", "_")}.txt`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  return (
    <>
      <div className="dashboard-heading">
        <div>
          <h1>Reports</h1>
          <p>Generate and download marketing reports.</p>
        </div>

        <select value={period} onChange={e => setPeriod(e.target.value)}>
          <option>This Month</option>
          <option>This Week</option>
          <option>Last Month</option>
          <option>This Year</option>
        </select>
      </div>

      <div className="module-card-grid">
        {reports.map(([title, description]) => (
          <Panel title={title} key={title}>
            <FileText size={30} color="#ff7417" />
            <p>{description}</p>
            <button className="orange-button" onClick={() => downloadReport(title)}>
              <Download size={16} /> Download Report
            </button>
          </Panel>
        ))}
      </div>
    </>
  );
}

// SETTINGS
export function SettingsPage() {
  const [name, setName] = useState("Admin User");
  const [email, setEmail] = useState("admin@marketai.com");
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [saved, setSaved] = useState(false);

  function saveSettings() {
    localStorage.setItem("marketAISettings", JSON.stringify({
      name, email, notifications, darkMode
    }));

    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <>
      <div className="dashboard-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your profile and dashboard preferences.</p>
        </div>
      </div>

      <Panel title="Profile Settings">
        <label className="settings-label">Full Name</label>
        <input value={name} onChange={e => setName(e.target.value)} />

        <label className="settings-label">Email Address</label>
        <input value={email} onChange={e => setEmail(e.target.value)} />
      </Panel>

      <Panel title="Preferences">
        <label className="settings-option">
          <span><Bell size={18}/> Notifications</span>
          <input
            type="checkbox"
            checked={notifications}
            onChange={e => setNotifications(e.target.checked)}
          />
        </label>

        <label className="settings-option">
          <span><Shield size={18}/> Dark Dashboard</span>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={e => setDarkMode(e.target.checked)}
          />
        </label>
      </Panel>

      <button className="orange-button" onClick={saveSettings}>
        <Save size={17}/> Save Settings
      </button>

      {saved && <p className="settings-saved">Settings saved successfully!</p>}
    </>
  );
}
