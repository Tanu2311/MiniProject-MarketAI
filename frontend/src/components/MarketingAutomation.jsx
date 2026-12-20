import React, { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  Search,
  Zap,
  Power,
} from "lucide-react";

const STORAGE_KEY = "marketingAutomations";

function MarketingAutomation() {
  const [automations, setAutomations] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    trigger: "New Customer",
    action: "Send Welcome Email",
    status: "Active",
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(automations)
    );
  }, [automations]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addAutomation = (e) => {
    e.preventDefault();

    const newAutomation = {
      id: Date.now(),
      ...form,
      createdAt: new Date().toLocaleDateString(),
    };

    setAutomations((prev) => [newAutomation, ...prev]);

    setForm({
      name: "",
      trigger: "New Customer",
      action: "Send Welcome Email",
      status: "Active",
    });
  };

  const deleteAutomation = (id) => {
    setAutomations((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const toggleStatus = (id) => {
    setAutomations((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status:
                item.status === "Active"
                  ? "Paused"
                  : "Active",
            }
          : item
      )
    );
  };

  const filteredAutomations = automations.filter((item) =>
    `${item.name} ${item.trigger} ${item.action}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeCount = automations.filter(
    (item) => item.status === "Active"
  ).length;

  const pausedCount = automations.filter(
    (item) => item.status === "Paused"
  ).length;

  return (
    <div className="automation-page">
      <div className="automation-header">
        <div>
          <h1>Marketing Automation</h1>
          <p>Create and manage automated marketing workflows.</p>
        </div>
      </div>

      <div className="automation-stats">
        <div className="automation-stat-card">
          <Zap />
          <div>
            <span>Total Automations</span>
            <h2>{automations.length}</h2>
          </div>
        </div>

        <div className="automation-stat-card">
          <Power />
          <div>
            <span>Active</span>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="automation-stat-card">
          <Power />
          <div>
            <span>Paused</span>
            <h2>{pausedCount}</h2>
          </div>
        </div>
      </div>

      <div className="automation-layout">
        <div className="automation-form-card">
          <h2>Create Automation</h2>

          <form onSubmit={addAutomation}>
            <label>Automation Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Welcome Workflow"
              required
            />

            <label>Trigger Event</label>
            <select
              name="trigger"
              value={form.trigger}
              onChange={handleChange}
            >
              <option>New Customer</option>
              <option>New Lead</option>
              <option>Campaign Created</option>
              <option>Customer Birthday</option>
              <option>Inactive Customer</option>
            </select>

            <label>Automation Action</label>
            <select
              name="action"
              value={form.action}
              onChange={handleChange}
            >
              <option>Send Welcome Email</option>
              <option>Send Follow-up Email</option>
              <option>Send Promotional Message</option>
              <option>Create Reminder</option>
              <option>Update Customer Status</option>
            </select>

            <label>Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Active</option>
              <option>Paused</option>
            </select>

            <button type="submit" className="automation-add-btn">
              <Plus size={18} />
              Create Automation
            </button>
          </form>
        </div>

        <div className="automation-list-card">
          <div className="automation-list-header">
            <h2>Automation Workflows</h2>

            <div className="automation-search">
              <Search size={18} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search automations..."
              />
            </div>
          </div>

          <div className="automation-table-wrapper">
            <table className="automation-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Trigger</th>
                  <th>Action</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredAutomations.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <strong>{item.name}</strong>
                    </td>

                    <td>{item.trigger}</td>
                    <td>{item.action}</td>

                    <td>
                      <span
                        className={`automation-status ${item.status.toLowerCase()}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td>{item.createdAt}</td>

                    <td>
                      <div className="automation-actions">
                        <button
                          className="automation-toggle-btn"
                          onClick={() => toggleStatus(item.id)}
                          title={
                            item.status === "Active"
                              ? "Pause automation"
                              : "Activate automation"
                          }
                        >
                          <Power size={17} />
                        </button>

                        <button
                          className="automation-delete-btn"
                          onClick={() => deleteAutomation(item.id)}
                          title="Delete automation"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredAutomations.length === 0 && (
                  <tr>
                    <td colSpan="6" className="automation-empty">
                      No automations found. Create your first workflow!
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

export default MarketingAutomation;