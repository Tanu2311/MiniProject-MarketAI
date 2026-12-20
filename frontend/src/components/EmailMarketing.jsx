import React, { useEffect, useState } from "react";
import { Mail, Plus, Trash2, Search } from "lucide-react";

const STORAGE_KEY = "emailCampaigns";

function EmailMarketing() {
  const [campaigns, setCampaigns] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    subject: "",
    audience: "",
    status: "Draft",
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(campaigns));
  }, [campaigns]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const createCampaign = (e) => {
    e.preventDefault();

    const campaign = {
      id: Date.now(),
      ...form,
      createdAt: new Date().toLocaleDateString(),
    };

    setCampaigns((prev) => [campaign, ...prev]);

    setForm({
      name: "",
      subject: "",
      audience: "",
      status: "Draft",
    });
  };

  const deleteCampaign = (id) => {
    setCampaigns((prev) =>
      prev.filter((campaign) => campaign.id !== id)
    );
  };

  const updateStatus = (id, status) => {
    setCampaigns((prev) =>
      prev.map((campaign) =>
        campaign.id === id
          ? { ...campaign, status }
          : campaign
      )
    );
  };

  const filteredCampaigns = campaigns.filter((campaign) =>
    `${campaign.name} ${campaign.subject} ${campaign.audience}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const sentCampaigns = campaigns.filter(
    (campaign) => campaign.status === "Sent"
  ).length;

  const draftCampaigns = campaigns.filter(
    (campaign) => campaign.status === "Draft"
  ).length;

  return (
    <div className="email-marketing">
      <div className="email-header">
        <div>
          <h1>Email Marketing</h1>
          <p>Create and manage your email campaigns.</p>
        </div>
      </div>

      <div className="email-stats">
        <div className="email-stat-card">
          <Mail />
          <div>
            <span>Total Campaigns</span>
            <h2>{campaigns.length}</h2>
          </div>
        </div>

        <div className="email-stat-card">
          <Mail />
          <div>
            <span>Draft Campaigns</span>
            <h2>{draftCampaigns}</h2>
          </div>
        </div>

        <div className="email-stat-card">
          <Mail />
          <div>
            <span>Sent Campaigns</span>
            <h2>{sentCampaigns}</h2>
          </div>
        </div>
      </div>

      <div className="email-layout">
        <div className="email-form-card">
          <h2>Create Email Campaign</h2>

          <form onSubmit={createCampaign}>
            <label>Campaign Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Diwali Offer"
              required
            />

            <label>Email Subject</label>
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Enter email subject"
              required
            />

            <label>Target Audience</label>
            <input
              name="audience"
              value={form.audience}
              onChange={handleChange}
              placeholder="e.g. Existing customers"
              required
            />

            <label>Campaign Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Draft</option>
              <option>Ready</option>
              <option>Sent</option>
            </select>

            <button type="submit" className="email-create-btn">
              <Plus size={18} />
              Create Campaign
            </button>
          </form>
        </div>

        <div className="email-list-card">
          <div className="email-list-header">
            <h2>Email Campaigns</h2>

            <div className="email-search">
              <Search size={18} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search campaigns..."
              />
            </div>
          </div>

          <div className="email-table-wrapper">
            <table className="email-table">
              <thead>
                <tr>
                  <th>Campaign</th>
                  <th>Subject</th>
                  <th>Audience</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredCampaigns.map((campaign) => (
                  <tr key={campaign.id}>
                    <td>
                      <strong>{campaign.name}</strong>
                    </td>

                    <td>{campaign.subject}</td>
                    <td>{campaign.audience}</td>

                    <td>
                      <select
                        className={`email-status ${campaign.status.toLowerCase()}`}
                        value={campaign.status}
                        onChange={(e) =>
                          updateStatus(campaign.id, e.target.value)
                        }
                      >
                        <option>Draft</option>
                        <option>Ready</option>
                        <option>Sent</option>
                      </select>
                    </td>

                    <td>{campaign.createdAt}</td>

                    <td>
                      <button
                        className="email-delete-btn"
                        onClick={() => deleteCampaign(campaign.id)}
                        title="Delete campaign"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredCampaigns.length === 0 && (
                  <tr>
                    <td colSpan="6" className="email-empty">
                      No campaigns found. Create your first campaign!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmailMarketing;