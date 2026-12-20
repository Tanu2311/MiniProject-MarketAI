
import React, { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  Megaphone,
  TrendingUp,
  PauseCircle,
  Wallet,
  BarChart3,
} from "lucide-react";

import "./SocialAnalytics.css";

const platforms = [
  "Google",
  "Instagram",
  "Facebook",
  "YouTube",
  "LinkedIn",
];

function SocialAnalytics({ campaigns = [] }) {
  const [selectedPlatform, setSelectedPlatform] =
    useState("All Platforms");

  const filteredCampaigns = useMemo(() => {
    if (selectedPlatform === "All Platforms") {
      return campaigns;
    }

    return campaigns.filter(
      (campaign) => campaign.platform === selectedPlatform
    );
  }, [campaigns, selectedPlatform]);

  const platformData = useMemo(() => {
    return platforms.map((platform) => {
      const platformCampaigns = filteredCampaigns.filter(
        (campaign) => campaign.platform === platform
      );

      const totalBudget = platformCampaigns.reduce(
        (total, campaign) =>
          total + Number(campaign.budget || 0),
        0
      );

      return {
        platform,
        campaigns: platformCampaigns.length,
        budget: totalBudget,
        active: platformCampaigns.filter(
          (campaign) => campaign.status === "Active"
        ).length,
        paused: platformCampaigns.filter(
          (campaign) => campaign.status === "Paused"
        ).length,
      };
    });
  }, [filteredCampaigns]);

  const visiblePlatformData =
    selectedPlatform === "All Platforms"
      ? platformData
      : platformData.filter(
          (item) => item.platform === selectedPlatform
        );

  const totalBudget = filteredCampaigns.reduce(
    (total, campaign) =>
      total + Number(campaign.budget || 0),
    0
  );

  const totalActive = filteredCampaigns.filter(
    (campaign) => campaign.status === "Active"
  ).length;

  const totalPaused = filteredCampaigns.filter(
    (campaign) => campaign.status === "Paused"
  ).length;

  const maxBudget = Math.max(
    ...visiblePlatformData.map((item) => item.budget),
    1
  );

  const stats = [
    {
      title: "Total Campaigns",
      value: filteredCampaigns.length,
      icon: Megaphone,
      color: "orange",
    },
    {
      title: "Active Campaigns",
      value: totalActive,
      icon: TrendingUp,
      color: "amber",
    },
    {
      title: "Paused Campaigns",
      value: totalPaused,
      icon: PauseCircle,
      color: "green",
    },
    {
      title: "Total Campaign Budget",
      value: `₹${totalBudget.toLocaleString("en-IN")}`,
      icon: Wallet,
      color: "gold",
    },
  ];

  return (
    <div className="social-analytics-page">

      {/* Page Heading */}
      <div className="social-page-heading">
        <div>
          <span className="social-eyebrow">
            MARKETAI / PERFORMANCE
          </span>

          <h1>Social Analytics</h1>

          <p>
            Track your campaign performance across platforms.
          </p>
        </div>

        <select
          className="social-platform-filter"
          value={selectedPlatform}
          onChange={(e) => setSelectedPlatform(e.target.value)}
          aria-label="Filter campaigns by platform"
        >
          <option value="All Platforms">All Platforms</option>

          {platforms.map((platform) => (
            <option key={platform} value={platform}>
              {platform}
            </option>
          ))}
        </select>
      </div>

      {/* Statistics */}
      <div className="social-stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="social-stat-card" key={stat.title}>
              <div className={`social-stat-icon ${stat.color}`}>
                <Icon size={21} />
              </div>

              <div className="social-stat-info">
                <span>{stat.title}</span>
                <h2>{stat.value}</h2>
                <p>Based on saved campaigns</p>
              </div>

              <div className="social-stat-decoration">
                <Icon size={35} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart and Distribution */}
      <div className="social-analytics-grid">

        {/* Campaign Distribution Chart */}
        <div className="social-panel">
          <div className="social-panel-heading">
            <div>
              <h2>
                {selectedPlatform === "All Platforms"
                  ? "All Platforms Campaign Distribution"
                  : `${selectedPlatform} Campaign Distribution`}
              </h2>

              <p>
                Campaign budget across marketing platforms
              </p>
            </div>

            <div className="social-panel-icon">
              <BarChart3 size={21} />
            </div>
          </div>

          {filteredCampaigns.length > 0 ? (
            <div className="social-chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={visiblePlatformData}
                  barCategoryGap="20%"
                  barGap={0}
                  margin={{
                    top: 10,
                    right: 12,
                    left: 5,
                    bottom: 5,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#30394b"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="platform"
                    stroke="#94a3b8"
                    tick={{ fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    stroke="#94a3b8"
                    tick={{ fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(value) =>
                      `₹${value.toLocaleString("en-IN")}`
                    }
                  />

                  <Tooltip
                    cursor={false}
                    formatter={(value) => [
                      `₹${Number(value).toLocaleString("en-IN")}`,
                      "Campaign Budget",
                    ]}
                    contentStyle={{
                      backgroundColor: "#171c2a",
                      border: "1px solid #ff7417",
                      borderRadius: "10px",
                      color: "#ffffff",
                    }}
                  />

                  <Bar
                    dataKey="budget"
                    fill="#ff7417"
                    radius={[7, 7, 0, 0]}
                    maxBarSize={90}
                    activeBar={false}
                    isAnimationActive={false}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="social-empty-state">
              <BarChart3 size={36} />
              <h3>No campaign data available</h3>
              <p>Create a campaign to see platform analytics.</p>
            </div>
          )}
        </div>

        {/* Platform Distribution */}
        <div className="social-panel">
          <div className="social-panel-heading">
            <div>
              <h2>Platform Distribution</h2>
              <p>Campaign budget and activity by platform</p>
            </div>
          </div>

          {filteredCampaigns.length > 0 ? (
            <div className="social-distribution-list">
              {visiblePlatformData.map((item, index) => {
                const percentage =
                  (item.budget / maxBudget) * 100;

                return (
                  <div
                    className="social-distribution-item"
                    key={item.platform}
                  >
                    <div className="social-distribution-label">
                      <span>{item.platform}</span>
                      <strong>{item.campaigns} campaigns</strong>
                    </div>

                    <div className="social-progress-track">
                      <div
                        className={`social-progress-fill color-${(index % 4) + 1}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    <div className="social-distribution-meta">
                      <span>
                        Budget: ₹
                        {item.budget.toLocaleString("en-IN")}
                      </span>
                      <span>{item.active} active</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="social-empty-state">
              <BarChart3 size={30} />
              <h3>No platform data</h3>
              <p>There are no campaigns for this selection.</p>
            </div>
          )}
        </div>
      </div>

      {/* Platform Performance Table */}
      <div className="social-panel social-performance-panel">
        <div className="social-panel-heading">
          <div>
            <h2>Platform Performance</h2>
            <p>Detailed campaign activity and budget summary</p>
          </div>
        </div>

        <div className="social-table-wrapper">
          <table className="social-performance-table">
            <thead>
              <tr>
                <th>Platform</th>
                <th>Campaigns</th>
                <th>Active</th>
                <th>Paused</th>
                <th>Total Budget</th>
                <th>Budget Share</th>
              </tr>
            </thead>

            <tbody>
              {visiblePlatformData.map((item) => {
                const share =
                  totalBudget > 0
                    ? (item.budget / totalBudget) * 100
                    : 0;

                return (
                  <tr key={item.platform}>
                    <td>
                      <span className="social-platform-name">
                        {item.platform}
                      </span>
                    </td>

                    <td>{item.campaigns}</td>

                    <td>
                      <span className="social-status active">
                        {item.active}
                      </span>
                    </td>

                    <td>
                      <span className="social-status paused">
                        {item.paused}
                      </span>
                    </td>

                    <td className="social-budget-cell">
                      ₹{item.budget.toLocaleString("en-IN")}
                    </td>

                    <td>
                      <div className="social-share-cell">
                        <div className="social-share-track">
                          <div
                            style={{ width: `${share}%` }}
                          />
                        </div>

                        <span>{share.toFixed(1)}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredCampaigns.length === 0 && (
            <p className="social-table-empty">
              No campaigns found. Add a campaign to view performance.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default SocialAnalytics;
