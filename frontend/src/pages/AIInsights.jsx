import React, { useState } from "react";
import {
  Lightbulb,
  TrendingUp,
  Wallet,
  Target,
  AlertCircle,
  CheckCircle,
  Sparkles,
  PauseCircle,
} from "lucide-react";
import "./AIInsights.css";

function AIInsights({ campaigns = [] }) {
  const [goal, setGoal] = useState("Increase engagement");
  const [generated, setGenerated] = useState(false);

  const totalCampaigns = campaigns.length;

  const activeCampaigns = campaigns.filter(
    (campaign) => campaign.status?.toLowerCase() === "active"
  );

  const pausedCampaigns = campaigns.filter(
    (campaign) => campaign.status?.toLowerCase() === "paused"
  );

  const totalBudget = campaigns.reduce(
    (sum, campaign) => sum + Number(campaign.budget || 0),
    0
  );

  const platformCounts = campaigns.reduce((result, campaign) => {
    const platform = campaign.platform || "Other";
    result[platform] = (result[platform] || 0) + 1;
    return result;
  }, {});

  const bestPlatform = Object.entries(platformCounts).sort(
    (a, b) => b[1] - a[1]
  )[0];

  const recommendations = {
    "Increase engagement": [
      "Publish interactive content such as polls, questions and short videos.",
      "Maintain a consistent posting schedule.",
      "Encourage audience comments and respond to them regularly.",
    ],
    "Increase followers": [
      "Create shareable content that attracts new audiences.",
      "Use relevant hashtags and platform-specific trends.",
      "Maintain a consistent content strategy.",
    ],
    "Generate leads": [
      "Use clear calls-to-action in your campaigns.",
      "Create landing pages with simple enquiry forms.",
      "Review campaign targeting to reach relevant audiences.",
    ],
    "Improve conversions": [
      "Review campaign budgets and focus on relevant audiences.",
      "Test different advertisements and messages.",
      "Monitor actual conversion data before changing your strategy.",
    ],
  };

  const insights = [];

  if (totalCampaigns === 0) {
    insights.push({
      title: "No campaign data available",
      description:
        "Create your first campaign to receive campaign-based insights.",
      type: "info",
    });
  } else {
    if (activeCampaigns.length > 0) {
      insights.push({
        title: "Active campaigns",
        description: `You currently have ${activeCampaigns.length} active campaign(s). Monitor their performance regularly.`,
        type: "success",
      });
    }

    if (pausedCampaigns.length > 0) {
      insights.push({
        title: "Review paused campaigns",
        description: `${pausedCampaigns.length} campaign(s) are paused. Review whether they should be restarted or updated.`,
        type: "warning",
      });
    }

    if (bestPlatform) {
      insights.push({
        title: "Most used platform",
        description: `${bestPlatform[0]} has the highest number of campaigns (${bestPlatform[1]}). Compare actual results across platforms.`,
        type: "success",
      });
    }

    insights.push({
      title: "Budget overview",
      description: `Your total campaign budget is ₹${totalBudget.toLocaleString("en-IN")}. Review spending regularly.`,
      type: "info",
    });
  }

  const stats = [
    {
      title: "Total Campaigns",
      value: totalCampaigns,
      icon: Target,
      color: "orange",
    },
    {
      title: "Active Campaigns",
      value: activeCampaigns.length,
      icon: TrendingUp,
      color: "amber",
    },
    {
      title: "Paused Campaigns",
      value: pausedCampaigns.length,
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

  const iconForType = (type) => {
    if (type === "success") return <CheckCircle size={20} />;
    if (type === "warning") return <AlertCircle size={20} />;
    return <Lightbulb size={20} />;
  };

  return (
    <div className="ai-insights-page">
      {/* Page Heading */}
      <div className="ai-insights-heading">
        <div>
          <span className="ai-insights-eyebrow">
            MARKETAI / INTELLIGENCE
          </span>
          <h1>AI Insights</h1>
          <p>Campaign-based insights and smart recommendations.</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="ai-insights-stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="ai-insights-stat-card" key={stat.title}>
              <div className={`ai-insights-stat-icon ${stat.color}`}>
                <Icon size={21} />
              </div>

              <div className="ai-insights-stat-info">
                <span>{stat.title}</span>
                <h2>{stat.value}</h2>
                <p>Based on saved campaigns</p>
              </div>

              <div className="ai-insights-stat-decoration">
                <Icon size={35} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Smart Recommendations */}
      <section className="ai-insights-panel">
        <div className="ai-insights-panel-heading">
          <div>
            <h2>Smart Recommendations</h2>
            <p>Suggestions based on your saved campaign activity.</p>
          </div>

          <div className="ai-insights-panel-icon">
            <Lightbulb size={21} />
          </div>
        </div>

        <div className="ai-insights-list">
          {insights.map((insight, index) => (
            <div
              className={`ai-insight-item ${insight.type}`}
              key={`${insight.title}-${index}`}
            >
              <div className="ai-insight-item-icon">
                {iconForType(insight.type)}
              </div>

              <div className="ai-insight-item-content">
                <h3>{insight.title}</h3>
                <p>{insight.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Generate Marketing Recommendations */}
      <section className="ai-insights-panel ai-goal-panel">
        <div className="ai-insights-panel-heading">
          <div>
            <h2>Generate Marketing Recommendations</h2>
            <p>Choose a marketing goal to view suggested next steps.</p>
          </div>

          <div className="ai-insights-panel-icon">
            <Sparkles size={21} />
          </div>
        </div>

        <label htmlFor="ai-marketing-goal">Select your marketing goal</label>

        <div className="ai-goal-controls">
          <select
            id="ai-marketing-goal"
            value={goal}
            onChange={(event) => {
              setGoal(event.target.value);
              setGenerated(false);
            }}
          >
            <option>Increase engagement</option>
            <option>Increase followers</option>
            <option>Generate leads</option>
            <option>Improve conversions</option>
          </select>

          <button
            className="ai-generate-button"
            type="button"
            onClick={() => setGenerated(true)}
          >
            <Sparkles size={17} />
            Generate Insights
          </button>
        </div>

        {generated && (
          <div className="ai-goal-results">
            <h3>Recommendations for: {goal}</h3>

            {recommendations[goal].map((item, index) => (
              <div className="ai-goal-result-item" key={index}>
                <div className="ai-goal-result-icon">
                  <CheckCircle size={19} />
                </div>
                <p>{item}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Information Note */}
      <div className="ai-insights-note">
        <Lightbulb size={18} />
        <p>
          Note: These recommendations use predefined rules and your saved
          campaign data. They are not generated by an external AI model.
        </p>
      </div>
    </div>
  );
}

export default AIInsights;
