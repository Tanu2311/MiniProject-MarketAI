
import React from "react";
import {
  Bell,
  UserRound,
  Megaphone,
  Users,
  Filter,
  Coins,
  TrendingUp,
  BarChart3,
} from "lucide-react";

const stats = [
  {
    title: "Reach",
    value: "1.2M",
    growth: "+12.5%",
    icon: Megaphone,
    color: "reach",
  },
  {
    title: "Engage",
    value: "84.5K",
    growth: "+18.2%",
    icon: Users,
    color: "engage",
  },
  {
    title: "Conv.",
    value: "4,320",
    growth: "+9.8%",
    icon: Filter,
    color: "conversion",
  },
  {
    title: "ROI",
    value: "245%",
    growth: "+32.1%",
    icon: Coins,
    color: "roi",
  },
];

function DashboardHome() {
  return (
    <div className="marketing-dashboard">
      <header className="marketing-topbar">
        <div className="topbar-spacer" />

        <button className="marketing-icon-btn" title="Notifications">
          <Bell size={22} />
          <span className="notification-dot" />
        </button>

        <button className="marketing-profile" title="Profile">
          <UserRound size={25} />
        </button>
      </header>

      <main className="marketing-content">
        <section className="marketing-welcome">
          <h1>
            Welcome Back, <span>Tanu</span> 👋
          </h1>
          <p>Here's your marketing performance at a glance.</p>
        </section>

        <section className="marketing-stats">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className={`marketing-stat-card ${item.color}`}
                key={item.title}
              >
                <div className="stat-heading">
                  <Icon size={27} />
                  <h3>{item.title}</h3>
                </div>

                <h2>{item.value}</h2>

                <p className="stat-growth">
                  <TrendingUp size={18} />
                  {item.growth}
                </p>
              </article>
            );
          })}
        </section>

        <section className="followers-card">
          <div className="followers-header">
            <div className="followers-title">
              <BarChart3 size={28} />
              <h2>Followers Growth Chart</h2>
            </div>

            <select defaultValue="6">
              <option value="6">Last 6 Months</option>
              <option value="3">Last 3 Months</option>
              <option value="12">Last 12 Months</option>
            </select>
          </div>

          <div className="growth-chart">
            <div className="chart-y-labels">
              <span>100K</span>
              <span>80K</span>
              <span>60K</span>
              <span>40K</span>
              <span>20K</span>
              <span>0</span>
            </div>

            <div className="chart-plot">
              <svg
                viewBox="0 0 700 280"
                preserveAspectRatio="none"
                className="growth-svg"
              >
                <defs>
                  <linearGradient
                    id="growthFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {[20, 68, 116, 164, 212, 260].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="700"
                    y2={y}
                    className="chart-grid-line"
                  />
                ))}

                <path
                  d="M12 212 C80 190 105 170 150 160
                     S245 100 290 112
                     S365 145 400 130
                     S485 65 520 70
                     S625 40 688 18
                     L688 260 L12 260 Z"
                  fill="url(#growthFill)"
                />

                <path
                  d="M12 212 C80 190 105 170 150 160
                     S245 100 290 112
                     S365 145 400 130
                     S485 65 520 70
                     S625 40 688 18"
                  fill="none"
                  stroke="#f1193d"
                  strokeWidth="4"
                  vectorEffect="non-scaling-stroke"
                />

                {[
                  [12, 212],
                  [150, 160],
                  [290, 112],
                  [400, 130],
                  [520, 70],
                  [688, 18],
                ].map(([x, y]) => (
                  <circle
                    key={`${x}-${y}`}
                    cx={x}
                    cy={y}
                    r="5"
                    fill="white"
                    stroke="#f1193d"
                    strokeWidth="3"
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </svg>

              <span className="chart-callout">Jun: 96K</span>

              <div className="chart-months">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default DashboardHome;
