import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import LandingPage from "./pages/LandingPage";
import SocialAnalytics from "./components/SocialAnalytics";
import PlatformComparison from "./components/PlatformComparison";
import api from "./services/api";
import AIContentStudio from "./pages/AIContentStudio";
import {
  Megaphone,
  Search,
  Menu,
  X,
  Share2,
  Brain,
  FileText,
  Settings,
  Bell,
  Plus,
  TrendingUp,
  PauseCircle,
  Wallet,
  RefreshCw,
  Trash2,
  Users,
  Eye,
  MousePointerClick,
  Sparkles,
  Download,
  Save,
  Shield,
  LogOut,
  Pencil,
  Briefcase,
  Monitor,
  Moon,
  Sun,
  Lock,
  Check,
  ShieldCheck
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import SEOAnalysis from "./components/SEOAnalysis";
import AIInsights from "./pages/AIInsights";
import "./App.css";


function Dashboard() {
  const [page, setPage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  useEffect(() => {
    let savedTheme = "dark";
    try {
      savedTheme = JSON.parse(localStorage.getItem("dashboardSettings") || "{}").theme || "dark";
    } catch {}
    document.body.classList.toggle("light-theme", savedTheme === "light");
    document.documentElement.dataset.marketTheme = savedTheme;
  }, []);

const handleSetPage = (nextPage) => {
  setPage(nextPage);
  setSidebarOpen(false);
};
  const [searchQuery, setSearchQuery] = useState("");
  const [campaigns, setCampaigns] = useState([]);
  const [currentUser, setCurrentUser] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("user")) || {};
  } catch {
    return {};
  }
});

const [loadingCampaigns, setLoadingCampaigns] = useState(true);
const [campaignError, setCampaignError] = useState("");

useEffect(() => {
  const fetchCampaigns = async () => {
    try {
      setLoadingCampaigns(true);
      setCampaignError("");

      const response = await api.get("/campaigns");

      setCampaigns(response.data);
    } catch (error) {
      console.error("Campaign fetch error:", error);

      setCampaignError(
        error.response?.data?.message ||
        "Unable to load campaigns. Please try again."
      );
    } finally {
      setLoadingCampaigns(false);
    }
  };

  fetchCampaigns();
}, []);

useEffect(() => {
  const updateUser = () => {
    try {
      setCurrentUser(
        JSON.parse(localStorage.getItem("user")) || {}
      );
    } catch {
      setCurrentUser({});
    }
  };

  window.addEventListener("auth-change", updateUser);

  return () => {
    window.removeEventListener("auth-change", updateUser);
  };
}, []);

const [showForm, setShowForm] = useState(false);
const [editingCampaign, setEditingCampaign] = useState(null);

const [name, setName] = useState("");
const [budget, setBudget] = useState("");
const [platform, setPlatform] = useState("Instagram");
const [status, setStatus] = useState("Active");
  const searchPages = [
  "Dashboard",
  "Campaigns",
  "SEO Analysis",
  "Social Analytics",
  "AI Insights",
  "AI Content Studio",
  "Reports",
  "Settings"
];

const searchResults = searchQuery.trim()
  ? searchPages.filter(item =>
      item.toLowerCase().includes(searchQuery.trim().toLowerCase())
    )
  : [];

  const totalBudget = campaigns.reduce(
    (sum, campaign) => sum + Number(campaign.budget || 0),
    0
  );

  const active = campaigns.filter(
    campaign => campaign.status === "Active"
  ).length;

  const paused = campaigns.filter(
    campaign => campaign.status === "Paused"
  ).length;

  
async function addCampaign() {
  if (!name.trim() || !budget || Number(budget) <= 0) {
    alert("Please enter campaign name and valid budget.");
    return;
  }

  try {
    const response = await api.post("/campaigns", {
      name: name.trim(),
      platform,
      budget: Number(budget),
      status
    });

    setCampaigns(prev => [
      ...prev,
      response.data.campaign
    ]);

    setName("");
    setBudget("");
    setPlatform("Instagram");
    setStatus("Active");
    setShowForm(false);

    alert("Campaign created successfully!");
  } catch (error) {
    console.error("Create campaign error:", error);

    alert(
      error.response?.data?.message ||
      "Unable to create campaign. Please try again."
    );
  }
}

function editCampaign(campaign) {
  setEditingCampaign(campaign);
  setName(campaign.name);
  setBudget(String(campaign.budget));
  setPlatform(campaign.platform);
  setStatus(campaign.status);
  setShowForm(true);
}

async function updateCampaign() {
  if (!name.trim() || !budget || Number(budget) <= 0) {
    alert("Please enter campaign name and valid budget.");
    return;
  }

  try {
    const response = await api.patch(
      `/campaigns/${editingCampaign._id}`,
      {
        name: name.trim(),
        platform,
        budget: Number(budget),
        status
      }
    );

    setCampaigns(prev =>
      prev.map(campaign =>
        campaign._id === editingCampaign._id
          ? response.data.campaign
          : campaign
      )
    );

    setShowForm(false);
    setEditingCampaign(null);
    setName("");
    setBudget("");
    setPlatform("Instagram");
    setStatus("Active");

    alert("Campaign updated successfully!");
  } catch (error) {
    console.error("Update campaign error:", error);

    alert(
      error.response?.data?.message ||
      "Unable to update campaign. Please try again."
    );
  }
}
  
async function deleteCampaign(id) {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this campaign?"
  );

  if (!confirmDelete) return;

  try {
    await api.delete(`/campaigns/${id}`);

    setCampaigns(prev =>
      prev.filter(campaign => campaign._id !== id)
    );

    alert("Campaign deleted successfully!");
  } catch (error) {
    console.error("Delete campaign error:", error);

    alert(
      error.response?.data?.message ||
      "Unable to delete campaign. Please try again."
    );
  }
}


  
async function toggleStatus(id) {
  const campaign = campaigns.find(c => c._id === id);

  if (!campaign) return;

  const newStatus =
    campaign.status === "Active" ? "Paused" : "Active";

  try {
    const response = await api.patch(`/campaigns/${id}`, {
      status: newStatus
    });

    setCampaigns(prev =>
      prev.map(c =>
        c._id === id ? response.data.campaign : c
      )
    );
  } catch (error) {
    console.error("Update campaign error:", error);

    alert(
      error.response?.data?.message ||
      "Unable to update campaign status."
    );
  }
}


  return (
    <div className={`market-dashboard ${sidebarOpen ? "sidebar-open" : ""}`}>

      <Sidebar
  activePage={page}
  setActivePage={handleSetPage}
/>

{sidebarOpen && (
  <button
    className="sidebar-overlay"
    aria-label="Close menu"
    onClick={() => setSidebarOpen(false)}
  />
)}

      <main className="market-main">

        <header className="market-topbar">
        <div className="topbar-left">
  <button
    className="menu-toggle"
    onClick={() => setSidebarOpen(!sidebarOpen)}
    aria-label={sidebarOpen ? "Close menu" : "Open menu"}
  >
    {sidebarOpen ? <X size={23} /> : <Menu size={23} />}
  </button>

  
<div className="topbar-brand">
  <svg viewBox="0 0 100 100" className="marketai-orbit-logo">
    <ellipse cx="50" cy="50" rx="43" ry="17" transform="rotate(-15 50 50)" />
    <ellipse cx="50" cy="50" rx="43" ry="17" transform="rotate(55 50 50)" />
    <ellipse cx="50" cy="50" rx="43" ry="17" transform="rotate(-55 50 50)" />
    <path
      d="M50 27 C55 42 58 45 73 50 C58 55 55 58 50 73 C45 58 42 55 27 50 C42 45 45 42 50 27Z"
      className="orbit-logo-star"
    />
    <circle cx="13" cy="42" r="2.5" />
    <circle cx="79" cy="16" r="2.5" />
    <circle cx="87" cy="68" r="2" />
  </svg>
  <span className="brand-market">Market</span>
  <span className="brand-ai">AI</span>
</div>

</div>
          <div className="market-search search-container">
  <Search size={18} />

  <input
    type="text"
    placeholder="Search dashboard pages..."
    value={searchQuery}
    onChange={e => setSearchQuery(e.target.value)}
  />

  {searchQuery.trim() && (
    <div className="search-results">
      {searchResults.length > 0 ? (
        searchResults.map(item => (
          <button
            key={item}
            onClick={() => {
              handleSetPage(item);
              setSearchQuery("");
            }}
          >
            <Search size={15} />
            {item}
          </button>
        ))
      ) : (
        <p>No matching pages found.</p>
      )}
    </div>
  )}
</div>

          <div className="topbar-user">

            <button
              className="notification-button"
              onClick={() => alert("No new notifications")}
            >
              <Bell size={20} />
            </button>

            <div className="user-avatar">
  {(currentUser.name || "U").charAt(0).toUpperCase()}
</div>

<div>
  <strong>{currentUser.name || "User"}</strong>
  <small>{currentUser.email || "No email available"}</small>
</div>

          </div>

        </header>

        {/* DASHBOARD */}

        {page === "Dashboard" && (
          <>
            <div className="dashboard-heading dashboard-welcome">

              <div className="welcome-heading-copy">
                <span className="welcome-eyebrow">YOUR MARKETING WORKSPACE</span>
                <h1>
                  {new Date().getHours() < 12
                    ? "Good morning,"
                    : new Date().getHours() < 17
                    ? "Good afternoon,"
                    : "Good evening,"}{" "}
                  <span>
                    {(currentUser.name || "there").trim().split(/\s+/)[0]}!
                  </span>
                </h1>
                <p>
                  Welcome back. Here's your marketing activity at a glance.
                </p>
              </div>

              <button
                className="orange-button"
                onClick={() => {
                  setEditingCampaign(null);
                  setName("");
                  setBudget("");
                  setPlatform("Instagram");
                  setStatus("Active");
                  setShowForm(true);
                }}
              >
                <Plus size={18} />
                Create Campaign
              </button>

            </div>

            <div className="dashboard-stats">

              
<StatCard
  title="Total Campaigns"
  value={campaigns.length}
  icon={<Megaphone />}
  color="orange"
  badge="Overall total"
/>

<StatCard
  title="Active Campaigns"
  value={active}
  icon={<TrendingUp />}
  color="green"
  badge="Running"
/>

<StatCard
  title="Paused Campaigns"
  value={paused}
  icon={<PauseCircle />}
  color="purple"
  badge="On hold"
/>

<StatCard
  title="Total Campaign Budget"
  value={`₹${totalBudget.toLocaleString("en-IN")}`}
  icon={<Wallet />}
  color="blue"
  badge="Allocated"
/>


            </div>

            <div className="dashboard-charts">

              <div className="dark-panel performance-panel">

                <div className="panel-title">
                  <div>
                    <h2>Campaign Performance</h2>
                    <p>Campaign budget comparison</p>
                  </div>
                </div>

                {campaigns.length === 0 ? (
                  <div className="empty-chart">
                    Create a campaign to see performance.
                  </div>
                ) : (
                  <div className="budget-chart">

                    <div className="chart-y-labels">
                      <span>₹{totalBudget.toLocaleString("en-IN")}</span>
                      <span>₹{Math.round(totalBudget * .75).toLocaleString("en-IN")}</span>
                      <span>₹{Math.round(totalBudget * .5).toLocaleString("en-IN")}</span>
                      <span>₹{Math.round(totalBudget * .25).toLocaleString("en-IN")}</span>
                      <span>₹0</span>
                    </div>

                    

<div className="chart-bars">
  {campaigns.map((campaign, index) => {
    const budget = Number(campaign.budget) || 0;

    const barHeight = totalBudget
      ? (budget / totalBudget) * 100
      : 8;

    return (
      <div
        className="chart-bar-column"
        key={campaign._id || index}
      >
        <div
          className="chart-bar"
          aria-label={`${campaign.name}: ₹${budget.toLocaleString("en-IN")}`}
          style={{
            height: `${Math.max(8, barHeight)}%`,
            animationDelay: `${index * 120}ms`
          }}
        />

        <span>{campaign.name}</span>
      </div>
    );
  })}
</div>



                  </div>
                )}

              </div>

              <div className="dark-panel audience-panel">

                <div className="panel-title">
                  <div>
                    <h2>Audience Overview</h2>
                    <p>Sample audience distribution</p>
                  </div>
                </div>

                <div className="audience-content">

  {/* DONUT CHART */}
  <AnimatedDonut>
  <div className="donut-center">
    <AnimatedCounter target={24800} isAudience />
    <span>Audience</span>
  </div>
</AnimatedDonut>



                 
<div className="audience-legend">
  <p>
    <i className="dot orange-dot" />
    Instagram <AnimatedCounter target={45} suffix="%" />
  </p>

  <p>
    <i className="dot purple-dot" />
    Facebook <AnimatedCounter target={30} suffix="%" />
  </p>

  <p>
    <i className="dot blue-dot" />
    YouTube <AnimatedCounter target={25} suffix="%" />
  </p>
</div>


                </div>

              </div>

            </div>

            <PlatformComparison campaigns={campaigns} />

          <CampaignPanel
  campaigns={campaigns}
  onCreate={() => {
    setEditingCampaign(null);
    setName("");
    setBudget("");
    setPlatform("Instagram");
    setStatus("Active");
    setShowForm(true);
  }}
  onEdit={editCampaign}
  onDelete={deleteCampaign}
  onToggle={toggleStatus}
  loadingCampaigns={loadingCampaigns}
  campaignError={campaignError}
/>



          </>
        )}

        {/* CAMPAIGNS */}

        {page === "Campaigns" && (
          <>
            <div className="dashboard-heading">
              <div>
                <h1>Campaign Management</h1>
                <p>Create, manage and track your campaigns.</p>
              </div>
            </div>

            <CampaignPanel
  campaigns={campaigns}
  onCreate={() => {
    setEditingCampaign(null);
    setName("");
    setBudget("");
    setPlatform("Instagram");
    setStatus("Active");
    setShowForm(true);
  }}
  onEdit={editCampaign}
  onDelete={deleteCampaign}
  onToggle={toggleStatus}
  loadingCampaigns={loadingCampaigns}
  campaignError={campaignError}
/>
          </>
        )}

        {/* SEO */}

        {page === "SEO Analysis" && <SEOAnalysis />}

        {/* SOCIAL ANALYTICS */}
        {page === "Social Analytics" && (
          <SocialAnalytics campaigns={campaigns} />
        )}

      

        {/* AI INSIGHTS */}

        {page === "AI Insights" && (
  <AIInsights campaigns={campaigns} />
)}    
      {/* AI CONTENT STUDIO */}

{page === "AI Content Studio" && (
  <AIContentStudio campaigns={campaigns} />
)}

        {/* REPORTS */}

        {page === "Reports" && (
          <Reports campaigns={campaigns} />
        )}

        {/* SETTINGS */}

        {page === "Settings" && <SettingsPage />}

      </main>

      {/* CREATE / EDIT CAMPAIGN MODAL */}

      {showForm && (
        <div className="modal-overlay">
          <div className="campaign-modal">
            <div className="panel-title">
              <h2>{editingCampaign ? "Edit Campaign" : "Create Campaign"}</h2>

              <button
                type="button"
                className="dots-button"
                aria-label="Close campaign form"
                onClick={() => {
                  setShowForm(false);
                  setEditingCampaign(null);
                  setName("");
                  setBudget("");
                  setPlatform("Instagram");
                  setStatus("Active");
                }}
              >
                ✕
              </button>
            </div>

            <label>Campaign Name</label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter campaign name"
            />

            <label>Platform</label>
            <select
              value={platform}
              onChange={e => setPlatform(e.target.value)}
            >
              <option>Instagram</option>
              <option>Facebook</option>
              <option>YouTube</option>
              <option>Google</option>
              <option>LinkedIn</option>
            </select>

            <label>Campaign Status</label>
            <select
              value={status}
              onChange={e => setStatus(e.target.value)}
            >
              <option value="Active">Active</option>
              <option value="Paused">Paused</option>
            </select>

            <label>Campaign Budget (₹)</label>
            <input
              type="number"
              value={budget}
              onChange={e => setBudget(e.target.value)}
              placeholder="Enter budget"
            />

            <button
              type="button"
              className="orange-button full-button"
              onClick={editingCampaign ? updateCampaign : addCampaign}
            >
              {editingCampaign ? "Update Campaign" : "Save Campaign"}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}


/* ANIMATED AUDIENCE COUNTER */

function AnimatedCounter({ target, suffix = "", isAudience = false }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let animationFrame;
    let startTime = null;

    const duration = 4000;

    const animate = (timestamp) => {
      if (startTime === null) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const easedProgress =
        1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(target * easedProgress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [target]);

  return (
    <strong>
      {isAudience
        ? `${(count / 1000).toFixed(1)}K`
        : `${count}${suffix}`}
    </strong>
  );
}


function AnimatedDonut({ children }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let animationFrame;
    let startTime = null;
    const duration = 4000;

    const animate = (timestamp) => {
      if (startTime === null) startTime = timestamp;

      const value = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - value, 3);

      setProgress(eased);

      if (value < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  const instagram = 45 * progress;
  const facebook = 30 * progress;
  const facebookEnd = instagram + facebook;

  return (
    <div
      className="donut-chart"
      style={{
       
background: `conic-gradient(
  #ff7417 0% ${instagram}%,
  #ffad42 ${instagram}% ${facebookEnd}%,
  #ffd08a ${facebookEnd}% 100%
)`

      }}
    >
      {children}
    </div>
  );
}



/* STAT CARD */

function StatCard({ title, value, icon, color, badge }) {
  return (
    <div className="dark-stat-card">

      <div className="stat-card-top">
        <div className={`stat-icon ${color}`}>
          {icon}
        </div>

        <span className={`stat-badge ${color}`}>
          {badge}
        </span>
      </div>

      <p>{title}</p>
      <h2>{value}</h2>

    </div>
  );
}

/* CAMPAIGN TABLE */


function CampaignPanel({
  campaigns,
  onCreate,
  onEdit,
  onDelete,
  onToggle,
  loadingCampaigns,
  campaignError
}) {
  return (
    <div className="dark-panel recent-campaigns">

      <div className="panel-title">
        <div>
          <h2>Recent Campaigns</h2>
          <p>Manage your marketing campaigns</p>
        </div>

        <button
          className="refresh-button"
          onClick={() => window.location.reload()}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="campaign-table-wrap">
        <table className="campaign-table">

          <thead>
            <tr>
              <th>CAMPAIGN</th>
              <th>PLATFORM</th>
              <th>BUDGET</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
              <th>EDIT</th>
            </tr>
          </thead>

          <tbody>
            {campaigns.map((campaign) => (
              <tr key={campaign._id}>

                <td>
                  <div className="campaign-name-cell">
                    <strong>{campaign.name}</strong>
                  </div>
                </td>

                <td>{campaign.platform}</td>

                <td>
                  ₹{Number(campaign.budget).toLocaleString("en-IN")}
                </td>

                <td>
                  <span
                    className={`campaign-status ${campaign.status.toLowerCase()}`}
                  >
                    {campaign.status}
                  </span>
                </td>

                <td>
                  <button
                    className="table-action"
                    onClick={() => onToggle(campaign._id)}
                  >
                    {campaign.status === "Active" ? "Pause" : "Activate"}
                  </button>

                  <button
                    className="table-delete"
                    onClick={() => onDelete(campaign._id)}
                    aria-label={`Delete ${campaign.name}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </td>

                <td>
                  <button
                    className="table-action edit-action"
                    onClick={() => onEdit(campaign)}
                  >
                    <Pencil size={14} />
                    Edit
                  </button>
                </td>

              </tr>
            ))}

            {loadingCampaigns && (
              <tr>
                <td colSpan="6">Loading campaigns...</td>
              </tr>
            )}

            {!loadingCampaigns && campaignError && (
              <tr>
                <td colSpan="6">{campaignError}</td>
              </tr>
            )}

            {!loadingCampaigns &&
              !campaignError &&
              campaigns.length === 0 && (
                <tr>
                  <td colSpan="6">
                    No campaigns yet. Create your first campaign!
                  </td>
                </tr>
              )}
          </tbody>

        </table>
      </div>

      <button className="orange-button" onClick={onCreate}>
        <Plus size={17} />
        Create Campaign
      </button>

    </div>
  );
}


/* SOCIAL ANALYTICS */



/* AI INSIGHTS */



/* REPORTS */


function Reports({ campaigns }) {
  const [period, setPeriod] = useState("This Month");
  const [selectedPlatform, setSelectedPlatform] =
    useState("All Platforms");

  function downloadReport() {
    const filteredCampaigns =
      selectedPlatform === "All Platforms"
        ? campaigns
        : campaigns.filter(
            c => c.platform === selectedPlatform
          );

    const totalBudget = filteredCampaigns.reduce(
      (sum, c) => sum + Number(c.budget || 0),
      0
    );

    const active = filteredCampaigns.filter(
      c => c.status === "Active"
    ).length;

    const paused = filteredCampaigns.filter(
      c => c.status === "Paused"
    ).length;

    const platformSummary =
  selectedPlatform === "All Platforms"
    ? [
        "Instagram",
        "Facebook",
        "YouTube",
        "Google",
        "LinkedIn"
      ]
    : [selectedPlatform];

const summaryLines = platformSummary.map(platform => {
  const items = filteredCampaigns.filter(
    c => c.platform === platform
  );

  const budget = items.reduce(
    (sum, c) => sum + Number(c.budget || 0),
    0
  );

  return `${platform}: ${items.length} campaigns | Budget: ₹${budget.toLocaleString("en-IN")}`;
});
    const content = [
      "========================================",
      "          MARKETAI MARKETING REPORT",
      "========================================",
      "",
      `Report Period: ${period}`,
      `Platform: ${selectedPlatform}`,
      `Generated On: ${new Date().toLocaleString("en-IN")}`,
      "",
      "--------------- OVERVIEW ---------------",
      `Total Campaigns: ${filteredCampaigns.length}`,
      `Active Campaigns: ${active}`,
      `Paused Campaigns: ${paused}`,
      `Total Campaign Budget: ₹${totalBudget.toLocaleString("en-IN")}`,
      "",
      "---------- PLATFORM SUMMARY ------------",
      ...summaryLines,
      "",
      "---------- CAMPAIGN DETAILS ------------",
      ...filteredCampaigns.map((c, i) =>
        `${i + 1}. ${c.name}\n   Platform: ${c.platform}\n   Budget: ₹${Number(c.budget).toLocaleString("en-IN")}\n   Status: ${c.status}`
      ),
      "",
      "========================================",
      "       END OF MARKETAI REPORT",
      "========================================"
    ].join("\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `MarketAI_${selectedPlatform.replace(/\s+/g, "_")}_Report.txt`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  }
  function downloadCSV() {
  const filteredCampaigns =
    selectedPlatform === "All Platforms"
      ? campaigns
      : campaigns.filter(
          c => c.platform === selectedPlatform
        );

  const headers = [
    "Campaign Name",
    "Platform",
    "Budget",
    "Status"
  ];

  const rows = filteredCampaigns.map(c => [
    c.name,
    c.platform,
    c.budget,
    c.status
  ]);

  const escapeCSV = value =>
    `"${String(value ?? "").replace(/"/g, '""')}"`;

  const csvContent = [
    headers.map(escapeCSV).join(","),
    ...rows.map(row => row.map(escapeCSV).join(","))
  ].join("\r\n");

  const blob = new Blob(
    ["\uFEFF" + csvContent],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `MarketAI_${selectedPlatform.replace(/\s+/g, "_")}_Report.csv`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
}

  return (
    <>
      <div className="dashboard-heading">
        <div>
          <h1>Reports</h1>
          <p>Generate and download marketing reports.</p>
        </div>

        <div className="report-filters">
          <select
            value={period}
            onChange={e => setPeriod(e.target.value)}
          >
            <option>This Month</option>
            <option>This Week</option>
            <option>Last Month</option>
            <option>This Year</option>
          </select>

          <select
            value={selectedPlatform}
            onChange={e => setSelectedPlatform(e.target.value)}
          >
            <option>All Platforms</option>
            <option>Instagram</option>
            <option>Facebook</option>
            <option>YouTube</option>
            <option>Google</option>
            <option>LinkedIn</option>
          </select>
        </div>
      </div>

      <div className="dark-panel module-panel">
        <FileText size={35} color="#ff7417" />

        <h2>Campaign Performance Report</h2>

        <p>
          Download your {selectedPlatform} campaign report.
        </p>

        <button
          className="orange-button"
          onClick={downloadReport}
        >
          <Download size={17} />
          Download Report
        </button>
        <button
  className="orange-button"
  onClick={downloadCSV}
>
  <Download size={17} />
  Download CSV
</button>
      </div>
    </>
  );
}




/* SETTINGS */

function SettingsPage() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("user")) || {}; }
    catch { return {}; }
  });
  const [stored] = useState(() => {
    try { return JSON.parse(localStorage.getItem("dashboardSettings")) || {}; }
    catch { return {}; }
  });
  const [name, setName] = useState(user.name || "");
  const [email, setEmail] = useState(user.email || "");
  const [jobTitle, setJobTitle] = useState(stored.jobTitle || "");
  const [workspace, setWorkspace] = useState(stored.workspace || "");
  const [industry, setIndustry] = useState(stored.industry || "Technology");
  const [companySize, setCompanySize] = useState(stored.companySize || "1–10 people");
  const [website, setWebsite] = useState(stored.website || "");
  const [notifications, setNotifications] = useState(stored.notifications ?? true);
  const [weeklyDigest, setWeeklyDigest] = useState(stored.weeklyDigest ?? true);
  const [productUpdates, setProductUpdates] = useState(stored.productUpdates ?? false);
  const [theme, setTheme] = useState(stored.theme || "dark");
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState("Profile");

  useEffect(() => {
    document.body.classList.toggle("light-theme", theme === "light");
    document.documentElement.dataset.marketTheme = theme;
  }, [theme]);

  function saveSettings() {
    const updatedUser = { ...user, name: name.trim(), email: email.trim() };
    const settings = {
      theme, notifications, weeklyDigest, productUpdates,
      jobTitle, workspace, industry, companySize, website
    };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    localStorage.setItem("dashboardSettings", JSON.stringify(settings));
    setUser(updatedUser);
    window.dispatchEvent(new Event("auth-change"));
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2600);
  }

  const tabs = [
    { label: "Profile", icon: Users },
    { label: "Business", icon: Briefcase },
    { label: "Notifications", icon: Bell },
    { label: "Appearance", icon: Monitor },
    { label: "Security", icon: Shield }
  ];

  return (
    <div className="settings-workspace">
      <div className="settings-page-heading">
        <div><span className="settings-eyebrow">WORKSPACE PREFERENCES</span>
          <h1>Settings &amp; profile</h1>
          <p>Manage your personal details, workspace preferences and account settings.</p>
        </div>
      </div>

      <nav className="settings-tabs" aria-label="Settings sections">
        {tabs.map(({label, icon: Icon}) => <button key={label}
          className={activeTab === label ? "active" : ""}
          onClick={() => setActiveTab(label)}><Icon size={17}/>{label}</button>)}
      </nav>

      {activeTab === "Profile" && <div className="settings-grid">
        <section className="settings-panel">
          <div className="settings-panel-heading"><span className="settings-panel-icon"><Users size={19}/></span>
            <div><h2>Profile</h2><p>Your personal information</p></div></div>
          <div className="settings-avatar-row"><div className="settings-avatar">{(name || "U").trim().charAt(0).toUpperCase()}</div>
            <div><strong>{name || "Your name"}</strong><small>Workspace member</small></div></div>
          <div className="settings-form-grid">
            <label>Full name<input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name"/></label>
            <label>Job title<input value={jobTitle} onChange={e => setJobTitle(e.target.value)} placeholder="e.g. Marketing manager"/></label>
            <label className="span-two">Work email<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@company.com"/></label>
          </div>
          <p className="settings-help">Your name and email are used across your MarketAI workspace.</p>
        </section>
        <section className="settings-panel">
          <div className="settings-panel-heading"><span className="settings-panel-icon"><Briefcase size={19}/></span>
            <div><h2>Business information</h2><p>Context used across your workspace</p></div></div>
          <div className="settings-form-grid">
            <label className="span-two">Workspace name<input value={workspace} onChange={e => setWorkspace(e.target.value)} placeholder="e.g. Acme Marketing"/></label>
            <label>Industry<select value={industry} onChange={e => setIndustry(e.target.value)}>
              <option>Technology</option><option>Creative agency</option><option>Education</option><option>Retail &amp; e-commerce</option><option>Healthcare</option><option>Finance</option><option>Other</option>
            </select></label>
            <label>Company size<select value={companySize} onChange={e => setCompanySize(e.target.value)}>
              <option>Just me</option><option>1–10 people</option><option>11–50 people</option><option>51–200 people</option><option>201+ people</option>
            </select></label>
            <label className="span-two">Website<input value={website} onChange={e => setWebsite(e.target.value)} placeholder="https://yourwebsite.com"/></label>
          </div>
          <p className="settings-help">Business details are saved in this browser and can be used as context when preparing content.</p>
        </section>
      </div>}

      {activeTab === "Business" && <section className="settings-panel settings-single-panel">
        <div className="settings-panel-heading"><span className="settings-panel-icon"><Briefcase size={19}/></span><div><h2>Business information</h2><p>Keep your workspace details up to date.</p></div></div>
        <div className="settings-form-grid">
          <label className="span-two">Workspace name<input value={workspace} onChange={e => setWorkspace(e.target.value)} placeholder="Your workspace"/></label>
          <label>Industry<select value={industry} onChange={e => setIndustry(e.target.value)}><option>Technology</option><option>Creative agency</option><option>Education</option><option>Retail &amp; e-commerce</option><option>Healthcare</option><option>Finance</option><option>Other</option></select></label>
          <label>Company size<select value={companySize} onChange={e => setCompanySize(e.target.value)}><option>Just me</option><option>1–10 people</option><option>11–50 people</option><option>51–200 people</option><option>201+ people</option></select></label>
          <label className="span-two">Website<input value={website} onChange={e => setWebsite(e.target.value)} placeholder="https://yourwebsite.com"/></label>
        </div>
      </section>}

      {activeTab === "Notifications" && <section className="settings-panel settings-single-panel">
        <div className="settings-panel-heading"><span className="settings-panel-icon"><Bell size={19}/></span><div><h2>Notifications</h2><p>Choose which workspace updates you want to keep enabled.</p></div></div>
        <div className="settings-toggle-row"><div><strong>Campaign alerts</strong><p>Delivery, budget and campaign activity preferences.</p></div><input type="checkbox" checked={notifications} onChange={e => setNotifications(e.target.checked)} aria-label="Campaign alerts"/></div>
        <div className="settings-toggle-row"><div><strong>Weekly performance digest</strong><p>A weekly summary of your campaign performance.</p></div><input type="checkbox" checked={weeklyDigest} onChange={e => setWeeklyDigest(e.target.checked)} aria-label="Weekly performance digest"/></div>
        <div className="settings-toggle-row"><div><strong>Product announcements</strong><p>Occasional updates about MarketAI features.</p></div><input type="checkbox" checked={productUpdates} onChange={e => setProductUpdates(e.target.checked)} aria-label="Product announcements"/></div>
      </section>}

      {activeTab === "Appearance" && <section className="settings-panel settings-single-panel">
        <div className="settings-panel-heading"><span className="settings-panel-icon"><Monitor size={19}/></span><div><h2>Appearance</h2><p>Choose the visual theme for your dashboard.</p></div></div>
        <div className="settings-theme-options">
          {[{id:"dark",title:"Dark",desc:"Deep navy workspace",icon:Moon},{id:"light",title:"Light",desc:"Bright and minimal",icon:Sun}].map(({id,title,desc,icon:Icon}) =>
            <button key={id} className={`settings-theme-choice ${theme === id ? "active" : ""}`} onClick={() => setTheme(id)}>
              <span className="settings-theme-icon"><Icon size={20}/></span><strong>{title}</strong><small>{desc}</small>{theme === id && <span className="settings-theme-check"><Check size={14}/></span>}
            </button>)}
        </div>
        <p className="settings-help">Your selected theme is applied immediately and saved when you select Save changes.</p>
      </section>}

      {activeTab === "Security" && <section className="settings-panel settings-single-panel">
        <div className="settings-panel-heading"><span className="settings-panel-icon"><Shield size={19}/></span><div><h2>Account security</h2><p>Basic account and session information.</p></div></div>
        <div className="settings-security-row"><div><Lock size={18}/><div><strong>Password</strong><p>Password is managed through your account sign-in.</p></div></div><span className="settings-status">Protected</span></div>
        <div className="settings-security-row"><div><ShieldCheck size={18}/><div><strong>Authentication</strong><p>Your account uses the MarketAI login session.</p></div></div><span className="settings-status">Enabled</span></div>
        <div className="settings-security-row"><div><Monitor size={18}/><div><strong>Active session</strong><p>This browser is currently signed in.</p></div></div><span className="settings-status">Current</span></div>
        <p className="settings-help">For security, never share your password or authentication token.</p>
      </section>}

      <div className="settings-bottom-row"><p>Changes are stored for this browser account.</p>
        <button className="settings-save-bottom" onClick={saveSettings}><Check size={17}/> Save changes</button></div>
      {saved && <p className="settings-saved"><Check size={16}/> Settings saved successfully.</p>}
    </div>
  );
}


function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const token = localStorage.getItem("token");

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={token ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
