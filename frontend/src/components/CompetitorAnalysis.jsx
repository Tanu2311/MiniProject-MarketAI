import React, { useState, useEffect } from "react";
import {
  Users,
  Plus,
  Search,
  Trash2,
  Globe,
  TrendingUp,
} from "lucide-react";

const CompetitorAnalysis = () => {
  const [competitors, setCompetitors] = useState(() => {
    return JSON.parse(localStorage.getItem("marketingCompetitors")) || [];
  });

  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    website: "",
    platform: "Instagram",
    followers: "",
    engagement: "",
  });

  useEffect(() => {
    localStorage.setItem(
      "marketingCompetitors",
      JSON.stringify(competitors)
    );
  }, [competitors]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addCompetitor = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("Please enter competitor name");
      return;
    }

    const newCompetitor = {
      id: Date.now(),
      ...form,
      followers: Number(form.followers) || 0,
      engagement: Number(form.engagement) || 0,
    };

    setCompetitors([...competitors, newCompetitor]);

    setForm({
      name: "",
      website: "",
      platform: "Instagram",
      followers: "",
      engagement: "",
    });
  };

  const deleteCompetitor = (id) => {
    setCompetitors(
      competitors.filter((competitor) => competitor.id !== id)
    );
  };

  const filteredCompetitors = competitors.filter((competitor) =>
    competitor.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalFollowers = competitors.reduce(
    (total, competitor) => total + competitor.followers,
    0
  );

  const averageEngagement = competitors.length
    ? (
        competitors.reduce(
          (total, competitor) => total + competitor.engagement,
          0
        ) / competitors.length
      ).toFixed(2)
    : "0";

  return (
    <div className="competitor-container">
      <div className="competitor-header">
        <div>
          <h1>Competitor Analysis</h1>
          <p>Track and compare your marketing competitors.</p>
        </div>
      </div>

      <div className="competitor-stats">
        <div className="competitor-stat-card">
          <Users />
          <div>
            <p>Total Competitors</p>
            <h2>{competitors.length}</h2>
          </div>
        </div>

        <div className="competitor-stat-card">
          <TrendingUp />
          <div>
            <p>Total Followers</p>
            <h2>{totalFollowers.toLocaleString()}</h2>
          </div>
        </div>

        <div className="competitor-stat-card">
          <Globe />
          <div>
            <p>Avg. Engagement</p>
            <h2>{averageEngagement}%</h2>
          </div>
        </div>
      </div>

      <div className="competitor-form-card">
        <h2>Add Competitor</h2>

        <form onSubmit={addCompetitor}>
          <input
            name="name"
            placeholder="Competitor Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="website"
            placeholder="Website URL"
            value={form.website}
            onChange={handleChange}
          />

          <select
            name="platform"
            value={form.platform}
            onChange={handleChange}
          >
            <option>Instagram</option>
            <option>Facebook</option>
            <option>YouTube</option>
            <option>LinkedIn</option>
            <option>Google</option>
          </select>

          <input
            type="number"
            name="followers"
            placeholder="Followers"
            min="0"
            value={form.followers}
            onChange={handleChange}
          />

          <input
            type="number"
            name="engagement"
            placeholder="Engagement Rate (%)"
            min="0"
            max="100"
            step="0.01"
            value={form.engagement}
            onChange={handleChange}
          />

          <button type="submit">
            <Plus size={18} /> Add Competitor
          </button>
        </form>
      </div>

      <div className="competitor-list-card">
        <div className="competitor-list-header">
          <h2>Competitor List</h2>

          <div className="competitor-search">
            <Search size={18} />
            <input
              placeholder="Search competitor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="competitor-table-wrapper">
          <table className="competitor-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Website</th>
                <th>Platform</th>
                <th>Followers</th>
                <th>Engagement</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredCompetitors.map((competitor) => (
                <tr key={competitor.id}>
                  <td>{competitor.name}</td>

                  <td>
                    {competitor.website ? (
                      <a
                        href={
                          competitor.website.startsWith("http")
                            ? competitor.website
                            : `https://${competitor.website}`
                        }
                        target="_blank"
                        rel="noreferrer"
                      >
                        Visit Website
                      </a>
                    ) : (
                      "Not added"
                    )}
                  </td>

                  <td>{competitor.platform}</td>

                  <td>
                    {competitor.followers.toLocaleString()}
                  </td>

                  <td>{competitor.engagement}%</td>

                  <td>
                    <button
                      className="competitor-delete-btn"
                      onClick={() => deleteCompetitor(competitor.id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredCompetitors.length === 0 && (
                <tr>
                  <td colSpan="6" className="competitor-empty">
                    No competitors found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CompetitorAnalysis;