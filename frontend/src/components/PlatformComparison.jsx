import React, { useMemo } from "react";
import { BarChart3 } from "lucide-react";
import "./PlatformComparison.css";

export default function PlatformComparison({ campaigns = [] }) {
  const platformData = useMemo(() => {
    const platformNames = [
      ...new Set(
        campaigns
          .map((campaign) => campaign.platform)
          .filter(Boolean)
      ),
    ];

    const totalBudget = campaigns.reduce(
      (sum, campaign) => sum + Number(campaign.budget || 0),
      0
    );

    return platformNames
      .map((platform) => {
        const platformCampaigns = campaigns.filter(
          (campaign) => campaign.platform === platform
        );

        const budget = platformCampaigns.reduce(
          (sum, campaign) => sum + Number(campaign.budget || 0),
          0
        );

        const active = platformCampaigns.filter(
          (campaign) => campaign.status === "Active"
        ).length;

        const paused = platformCampaigns.filter(
          (campaign) => campaign.status === "Paused"
        ).length;

        return {
          platform,
          campaigns: platformCampaigns.length,
          active,
          paused,
          budget,
          share: totalBudget > 0 ? (budget / totalBudget) * 100 : 0,
        };
      })
      .sort((a, b) => b.budget - a.budget);
  }, [campaigns]);

  const totalBudget = campaigns.reduce(
    (sum, campaign) => sum + Number(campaign.budget || 0),
    0
  );

  return (
    <section className="platform-comparison-panel">
      <div className="platform-comparison-heading">
        <div>
          <h2>Platform Comparison</h2>
          <p>Compare campaign budgets and activity by platform</p>
        </div>
        <div className="platform-comparison-icon" aria-hidden="true">
          <BarChart3 size={21} />
        </div>
      </div>

      {platformData.length === 0 ? (
        <div className="platform-comparison-empty">
          No platform data yet. Create a campaign to see the comparison.
        </div>
      ) : (
        <div className="platform-comparison-table-wrap">
          <table className="platform-comparison-table">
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
              {platformData.map((item) => (
                <tr key={item.platform}>
                  <td className="platform-comparison-name">{item.platform}</td>
                  <td>{item.campaigns}</td>
                  <td className="platform-comparison-active">{item.active}</td>
                  <td className="platform-comparison-paused">{item.paused}</td>
                  <td className="platform-comparison-budget">
                    ₹{item.budget.toLocaleString("en-IN")}
                  </td>
                  <td>
                    <div className="platform-comparison-share">
                      <div className="platform-comparison-track">
                        <span style={{ width: `${item.share}%` }} />
                      </div>
                      <small>{item.share.toFixed(1)}%</small>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={4}>Total budget</td>
                <td className="platform-comparison-budget">
                  ₹{totalBudget.toLocaleString("en-IN")}
                </td>
                <td>100%</td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </section>
  );
}
