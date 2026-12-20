import React, { useEffect, useState } from "react";
import { UserPlus, Search, Trash2, Users } from "lucide-react";

const STORAGE_KEY = "marketingLeads";

function LeadManagement() {
  const [leads, setLeads] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    source: "Website",
    status: "New",
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  }, [leads]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addLead = (e) => {
    e.preventDefault();

    const newLead = {
      id: Date.now(),
      ...form,
      createdAt: new Date().toLocaleDateString(),
    };

    setLeads((prev) => [newLead, ...prev]);

    setForm({
      name: "",
      email: "",
      phone: "",
      source: "Website",
      status: "New",
    });
  };

  const deleteLead = (id) => {
    setLeads((prev) => prev.filter((lead) => lead.id !== id));
  };

  const updateStatus = (id, status) => {
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === id ? { ...lead, status } : lead
      )
    );
  };

  const filteredLeads = leads.filter((lead) =>
    `${lead.name} ${lead.email} ${lead.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const newLeads = leads.filter((lead) => lead.status === "New").length;
  const contactedLeads = leads.filter(
    (lead) => lead.status === "Contacted"
  ).length;
  const convertedLeads = leads.filter(
    (lead) => lead.status === "Converted"
  ).length;

  return (
    <div className="lead-management">
      <div className="lead-header">
        <div>
          <h1>Lead Management</h1>
          <p>Manage potential customers and track their progress.</p>
        </div>
      </div>

      <div className="lead-stats">
        <div className="lead-stat-card">
          <Users />
          <div>
            <span>Total Leads</span>
            <h2>{leads.length}</h2>
          </div>
        </div>

        <div className="lead-stat-card">
          <UserPlus />
          <div>
            <span>New Leads</span>
            <h2>{newLeads}</h2>
          </div>
        </div>

        <div className="lead-stat-card">
          <Users />
          <div>
            <span>Contacted</span>
            <h2>{contactedLeads}</h2>
          </div>
        </div>

        <div className="lead-stat-card">
          <Users />
          <div>
            <span>Converted</span>
            <h2>{convertedLeads}</h2>
          </div>
        </div>
      </div>

      <div className="lead-content">
        <div className="lead-form-card">
          <h2>Add New Lead</h2>

          <form onSubmit={addLead}>
            <label>Full Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter customer name"
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />

            <label>Phone Number</label>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              required
            />

            <label>Lead Source</label>
            <select
              name="source"
              value={form.source}
              onChange={handleChange}
            >
              <option>Website</option>
              <option>Instagram</option>
              <option>Facebook</option>
              <option>Google Ads</option>
              <option>Referral</option>
            </select>

            <button type="submit" className="lead-add-btn">
              <UserPlus size={18} />
              Add Lead
            </button>
          </form>
        </div>

        <div className="lead-table-card">
          <div className="lead-table-header">
            <h2>All Leads</h2>

            <div className="lead-search">
              <Search size={18} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search leads..."
              />
            </div>
          </div>

          <div className="lead-table-wrapper">
            <table className="lead-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Source</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead.id}>
                    <td>
                      <strong>{lead.name}</strong>
                      <small>{lead.phone}</small>
                    </td>

                    <td>{lead.email}</td>
                    <td>{lead.source}</td>

                    <td>
                      <select
                        className={`lead-status ${lead.status.toLowerCase()}`}
                        value={lead.status}
                        onChange={(e) =>
                          updateStatus(lead.id, e.target.value)
                        }
                      >
                        <option>New</option>
                        <option>Contacted</option>
                        <option>Converted</option>
                        <option>Lost</option>
                      </select>
                    </td>

                    <td>{lead.createdAt}</td>

                    <td>
                      <button
                        className="lead-delete-btn"
                        onClick={() => deleteLead(lead.id)}
                        title="Delete lead"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredLeads.length === 0 && (
                  <tr>
                    <td colSpan="6" className="lead-empty">
                      No leads found. Add your first lead!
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

export default LeadManagement;
