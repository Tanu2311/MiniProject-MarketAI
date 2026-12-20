import React, { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  Search,
  Users,
  DollarSign,
  Link as LinkIcon,
} from "lucide-react";

const STORAGE_KEY = "affiliatePartners";

function AffiliateMarketing() {
  const [partners, setPartners] = useState(() => {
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
    referralLink: "",
    commission: "",
    status: "Active",
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(partners));
  }, [partners]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addPartner = (e) => {
    e.preventDefault();

    const newPartner = {
      id: Date.now(),
      ...form,
      commission: Number(form.commission),
      createdAt: new Date().toLocaleDateString(),
    };

    setPartners((prev) => [newPartner, ...prev]);

    setForm({
      name: "",
      email: "",
      referralLink: "",
      commission: "",
      status: "Active",
    });
  };

  const deletePartner = (id) => {
    setPartners((prev) =>
      prev.filter((partner) => partner.id !== id)
    );
  };

  const updateStatus = (id, status) => {
    setPartners((prev) =>
      prev.map((partner) =>
        partner.id === id ? { ...partner, status } : partner
      )
    );
  };

  const filteredPartners = partners.filter((partner) =>
    `${partner.name} ${partner.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activePartners = partners.filter(
    (partner) => partner.status === "Active"
  ).length;

  const inactivePartners = partners.filter(
    (partner) => partner.status === "Inactive"
  ).length;

  const totalCommission = partners.reduce(
    (total, partner) => total + partner.commission,
    0
  );

  return (
    <div className="affiliate-page">
      <div className="affiliate-header">
        <div>
          <h1>Affiliate Marketing</h1>
          <p>Manage affiliate partners and commission rates.</p>
        </div>
      </div>

      <div className="affiliate-stats">
        <div className="affiliate-stat-card">
          <Users />
          <div>
            <span>Total Partners</span>
            <h2>{partners.length}</h2>
          </div>
        </div>

        <div className="affiliate-stat-card">
          <Users />
          <div>
            <span>Active Partners</span>
            <h2>{activePartners}</h2>
          </div>
        </div>

        <div className="affiliate-stat-card">
          <Users />
          <div>
            <span>Inactive Partners</span>
            <h2>{inactivePartners}</h2>
          </div>
        </div>

        <div className="affiliate-stat-card">
          <DollarSign />
          <div>
            <span>Total Commission</span>
            <h2>₹{totalCommission.toLocaleString("en-IN")}</h2>
          </div>
        </div>
      </div>

      <div className="affiliate-layout">
        <div className="affiliate-form-card">
          <h2>Add Affiliate Partner</h2>

          <form onSubmit={addPartner}>
            <label>Partner Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter partner name"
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

            <label>Referral Link</label>
            <input
              type="url"
              name="referralLink"
              value={form.referralLink}
              onChange={handleChange}
              placeholder="https://example.com/ref"
              required
            />

            <label>Commission Amount (₹)</label>
            <input
              type="number"
              name="commission"
              value={form.commission}
              onChange={handleChange}
              placeholder="Enter commission"
              min="0"
              required
            />

            <label>Partner Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>

            <button type="submit" className="affiliate-add-btn">
              <Plus size={18} />
              Add Partner
            </button>
          </form>
        </div>

        <div className="affiliate-list-card">
          <div className="affiliate-list-header">
            <h2>Affiliate Partners</h2>

            <div className="affiliate-search">
              <Search size={18} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search partners..."
              />
            </div>
          </div>

          <div className="affiliate-table-wrapper">
            <table className="affiliate-table">
              <thead>
                <tr>
                  <th>Partner</th>
                  <th>Referral Link</th>
                  <th>Commission</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredPartners.map((partner) => (
                  <tr key={partner.id}>
                    <td>
                      <strong>{partner.name}</strong>
                      <small>{partner.email}</small>
                    </td>

                    <td>
                      <a
                        href={partner.referralLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="affiliate-link"
                      >
                        <LinkIcon size={14} />
                        Open Link
                      </a>
                    </td>

                    <td>
                      ₹{partner.commission.toLocaleString("en-IN")}
                    </td>

                    <td>
                      <select
                        className={`affiliate-status ${partner.status.toLowerCase()}`}
                        value={partner.status}
                        onChange={(e) =>
                          updateStatus(partner.id, e.target.value)
                        }
                      >
                        <option>Active</option>
                        <option>Inactive</option>
                      </select>
                    </td>

                    <td>{partner.createdAt}</td>

                    <td>
                      <button
                        className="affiliate-delete-btn"
                        onClick={() => deletePartner(partner.id)}
                        title="Delete partner"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredPartners.length === 0 && (
                  <tr>
                    <td colSpan="6" className="affiliate-empty">
                      No affiliate partners found.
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

export default AffiliateMarketing;