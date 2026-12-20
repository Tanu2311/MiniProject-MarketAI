
import React from "react";
import {
  Megaphone,
  CheckCircle,
  Wallet,
  CirclePause,
} from "lucide-react";

import StatCard from "./StatCard";

function AnalyticsCards({ campaigns }) {
  // Total campaigns
  const totalCampaigns = campaigns.length;

  // Active campaigns
  const activeCampaigns = campaigns.filter(
    (campaign) => campaign.status === "Active"
  ).length;

  // Paused campaigns
  const pausedCampaigns = campaigns.filter(
    (campaign) => campaign.status === "Paused"
  ).length;

  // Total budget
  const totalBudget = campaigns.reduce(
    (total, campaign) => total + Number(campaign.budget || 0),
    0
  );

  return (
    <div className="stats-grid">
      <StatCard
        title="Total Campaigns"
        value={totalCampaigns}
        icon={Megaphone}
        color="orange"
        trend="Live database data"
      />

      <StatCard
        title="Active Campaigns"
        value={activeCampaigns}
        icon={CheckCircle}
        color="green"
        trend="Currently active"
      />

      <StatCard
        title="Paused Campaigns"
        value={pausedCampaigns}
        icon={CirclePause}
        color="purple"
        trend="Currently paused"
      />

      <StatCard
        title="Total Campaign Budget"
        value={`₹${totalBudget.toLocaleString("en-IN")}`}
        icon={Wallet}
        color="blue"
        trend="Total allocated budget"
      />
    </div>
  );
}

export default AnalyticsCards;
