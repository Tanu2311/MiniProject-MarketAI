
import React, { useEffect, useState } from "react";
import api from "../services/api";

function AnalyticsSummary() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await api.get("/analytics/summary");
        setAnalytics(response.data);
      } catch (error) {
        setError("Unable to load analytics.");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return <p className="analytics-loading">Loading analytics...</p>;
  }

  if (error) {
    return <p className="analytics-error">{error}</p>;
  }

  if (!analytics) {
    return null;
  }

  const cards = [
    {
      title: "Total Campaigns",
      value: analytics.totalCampaigns ?? 0,
    },
    {
      title: "Active Campaigns",
      value: analytics.activeCampaigns ?? 0,
    },
    {
      title: "Completed Campaigns",
      value: analytics.completedCampaigns ?? 0,
    },
    {
      title: "Paused Campaigns",
      value: analytics.pausedCampaigns ?? 0,
    },
    {
      title: "Total Budget",
      value: `₹${Number(analytics.totalBudget ?? 0).toLocaleString("en-IN")}`,
    },
    {
      title: "Active Budget",
      value: `₹${Number(analytics.activeBudget ?? 0).toLocaleString("en-IN")}`,
    },
  ];

  return (
    <div className="analytics-summary">
      {cards.map((card) => (
        <div className="analytics-summary-card" key={card.title}>
          <h3>{card.title}</h3>
          <p>{card.value}</p>
        </div>
      ))}
    </div>
  );
}

export default AnalyticsSummary;
