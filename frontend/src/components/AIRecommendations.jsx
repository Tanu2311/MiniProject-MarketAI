
import React from "react";
import { Brain, Lightbulb, AlertTriangle, CheckCircle } from "lucide-react";

function AIRecommendations({ campaigns = [] }) {
  const recommendations = [];

  const activeCampaigns = campaigns.filter(
    (campaign) => campaign.status === "Active"
  );

  const pausedCampaigns = campaigns.filter(
    (campaign) => campaign.status === "Paused"
  );

  const totalBudget = campaigns.reduce(
    (total, campaign) => total + Number(campaign.budget || 0),
    0
  );

  if (campaigns.length === 0) {
    recommendations.push({
      type: "info",
      title: "Create Your First Campaign",
      message:
        "Start your marketing journey by creating your first campaign.",
      icon: Lightbulb,
    });
  }

  if (activeCampaigns.length > 0) {
    recommendations.push({
      type: "success",
      title: "Active Campaigns",
      message: `You currently have ${activeCampaigns.length} active campaign(s). Monitor their performance regularly.`,
      icon: CheckCircle,
    });
  }

  if (pausedCampaigns.length > 0) {
    recommendations.push({
      type: "warning",
      title: "Review Paused Campaigns",
      message: `${pausedCampaigns.length} campaign(s) are paused. Review them to decide whether to resume or complete them.`,
      icon: AlertTriangle,
    });
  }

  if (totalBudget > 50000) {
    recommendations.push({
      type: "warning",
      title: "High Campaign Budget",
      message:
        "Your total campaign budget exceeds ₹50,000. Review budget allocation carefully.",
      icon: AlertTriangle,
    });
  }

  if (campaigns.length > 0 && recommendations.length === 0) {
    recommendations.push({
      type: "info",
      title: "Campaign Review",
      message:
        "Review campaign status and budget regularly to keep your marketing organized.",
      icon: Lightbulb,
    });
  }

  return (
    <div className="dashboard-card ai-recommendations">
      <div className="card-heading">
        <div className="ai-heading">
          <Brain size={24} />
          <div>
            <h2>AI Campaign Recommendations</h2>
            <p>Smart suggestions based on campaign data</p>
          </div>
        </div>
      </div>

      <div className="recommendation-list">
        {recommendations.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              className={`recommendation-item ${item.type}`}
              key={index}
            >
              <div className="recommendation-icon">
                <Icon size={20} />
              </div>

              <div>
                <h3>{item.title}</h3>
                <p>{item.message}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AIRecommendations;
