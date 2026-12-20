
import React from "react";
import {
  LayoutDashboard,
  Megaphone,
  Search,
  Share2,
  Brain,
  Sparkles,
  FileText,
  Settings,
  LogOut
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Campaigns", icon: Megaphone },
  { name: "SEO Analysis", icon: Search },
  { name: "Social Analytics", icon: Share2 },
  { name: "AI Insights", icon: Brain },
  { name: "AI Content Studio", icon: Sparkles },
  { name: "Reports", icon: FileText },
  { name: "Settings", icon: Settings }
];

export default function Sidebar({ activePage, setActivePage }) {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userName = user.name || "User";
  const userEmail = user.email || "";

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.dispatchEvent(new Event("auth-change"));
    navigate("/login", { replace: true });
  }

  return (
    <aside className="market-sidebar">
      
<div className="market-logo">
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
  <span>Market</span><span>AI</span>
</div>


      <p className="market-subtitle">Marketing Intelligence</p>
      <p className="menu-label">MAIN MENU</p>

      <nav className="sidebar-navigation">
        {menuItems.map(({ name, icon: Icon }) => (
          <button
            key={name}
            className={`side-link ${
              activePage === name ? "selected" : ""
            }`}
            onClick={() => setActivePage(name)}
          >
            <Icon size={19} />
            <span>{name}</span>
          </button>
        ))}
      </nav>

      <div className="side-divider" />

      <button className="side-link" onClick={handleLogout}>
        <LogOut size={19} />
        <span>Logout</span>
      </button>

      <div className="sidebar-user">
        <div className="user-avatar">
          {userName.charAt(0).toUpperCase()}
        </div>

        <div>
          <strong>{userName}</strong>
          <small>{userEmail}</small>
        </div>
      </div>
    </aside>
  );
}
