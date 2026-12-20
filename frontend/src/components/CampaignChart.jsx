
import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function CampaignChart({ campaigns }) {
  const chartData = campaigns.map((campaign) => ({
    name: campaign.name,
    budget: Number(campaign.budget || 0),
  }));

  return (
    <div style={{ width: "100%", height: 300 }}>
      {campaigns.length === 0 ? (
        <p style={{ textAlign: "center", padding: "40px" }}>
          Create campaigns to view budget analytics.
        </p>
      ) : (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#2a2d3a"
            />

            <XAxis
              dataKey="name"
              stroke="#94a3b8"
            />

            <YAxis
              stroke="#94a3b8"
            />

            <Tooltip
              formatter={(value) => [
                `₹${Number(value).toLocaleString("en-IN")}`,
                "Budget",
              ]}
              contentStyle={{
                backgroundColor: "#161b27",
                border: "1px solid #2a2d3a",
                borderRadius: "8px",
                color: "#ffffff",
              }}
            />

            <Bar
              dataKey="budget"
              fill="#f97316"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default CampaignChart;
