import React from "react";
import { TrendingUp, TrendingDown, Target, DollarSign } from "lucide-react";

const CampaignInsights = ({ campaigns = [] }) => {
  const total = campaigns.length;

  const active = campaigns.filter(
    (campaign) => campaign.status?.toLowerCase() === "active"
  ).length;

  const totalBudget = campaigns.reduce(
    (sum, campaign) => sum + Number(campaign.budget || 0),
    0
  );

  const averageBudget = total
    ? (totalBudget / total).toFixed(2)
    : "0.00";

  const insights = [
    {
      title: "Total Campaigns",
      value: total,
      icon: <Target />,
      description: "Campaigns created",
    },
    {
      title: "Active Campaigns",
      value: active,
      icon: <TrendingUp />,
      description: "Currently active",
    },
    {
      title: "Total Budget",
      value: `₹${totalBudget.toLocaleString("en-IN")}`,
      icon: <DollarSign />,
      description: "Combined campaign budget",
    },
    {
      title: "Average Budget",
      value: `₹${Number(averageBudget).toLocaleString("en-IN")}`,
      icon: <TrendingDown />,
      description: "Budget per campaign",
    },
  ];

  return (
    <div className="campaign-insights">
      <h1>Campaign Insights</h1>
      <p className="insights-subtitle">
        Understand your campaign performance at a glance.
      </p>

      <div className="insights-grid">
        {insights.map((item) => (
          <div className="insight-card" key={item.title}>
            <div className="insight-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <h2>{item.value}</h2>
            <p>{item.description}</p>
          </div>
        ))}
      </div>

      <div className="insights-info">
        <h2>Campaign Overview</h2>
        {total === 0 ? (
          <p>No campaigns available. Add campaigns to view insights.</p>
        ) : (
          <p>
            You have {total} campaign(s), with {active} currently active.
            Your combined campaign budget is ₹
            {totalBudget.toLocaleString("en-IN")}.
          </p>
        )}
      </div>
    </div>
  );
};

export default CampaignInsights;