
import React from "react";
import { Download, FileText } from "lucide-react";

function Reports({ campaigns = [] }) {
  const downloadReport = () => {
    if (campaigns.length === 0) {
      alert("No campaign data available to download.");
      return;
    }

    const headers = [
      "Campaign Name",
      "Platform",
      "Budget",
      "Status",
    ];

    const rows = campaigns.map((campaign) => [
      campaign.name,
      campaign.platform,
      campaign.budget,
      campaign.status,
    ]);

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "campaign-report.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const totalBudget = campaigns.reduce(
    (total, campaign) => total + Number(campaign.budget || 0),
    0
  );

  return (
    <div className="reports-container">
      <div className="page-heading">
        <div>
          <h1>Marketing Reports</h1>
          <p>Download your campaign performance report.</p>
        </div>
      </div>

      <div className="dashboard-card report-card">
        <FileText size={40} />

        <h2>Campaign Report</h2>

        <p>
          Export your campaign details, budgets, and statuses
          into a CSV file.
        </p>

        <div className="report-stats">
          <div>
            <span>Total Campaigns</span>
            <strong>{campaigns.length}</strong>
          </div>

          <div>
            <span>Total Budget</span>
            <strong>
              ₹{totalBudget.toLocaleString("en-IN")}
            </strong>
          </div>
        </div>

        <button
          className="primary-btn"
          onClick={downloadReport}
        >
          <Download size={18} />
          Download CSV Report
        </button>
      </div>
    </div>
  );
}

export default Reports;
