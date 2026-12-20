import React, { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  Search,
  Headset,
  MessageCircle,
} from "lucide-react";

const STORAGE_KEY = "marketingSupportTickets";

function CustomerSupport() {
  const [tickets, setTickets] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    customer: "",
    subject: "",
    category: "General",
    priority: "Medium",
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
  }, [tickets]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addTicket = (e) => {
    e.preventDefault();

    const newTicket = {
      id: Date.now(),
      ticketNumber: `TKT-${String(tickets.length + 1).padStart(3, "0")}`,
      ...form,
      status: "Open",
      createdAt: new Date().toLocaleDateString(),
    };

    setTickets((prev) => [newTicket, ...prev]);

    setForm({
      customer: "",
      subject: "",
      category: "General",
      priority: "Medium",
    });
  };

  const deleteTicket = (id) => {
    setTickets((prev) =>
      prev.filter((ticket) => ticket.id !== id)
    );
  };

  const updateStatus = (id, status) => {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === id ? { ...ticket, status } : ticket
      )
    );
  };

  const filteredTickets = tickets.filter((ticket) =>
    `${ticket.customer} ${ticket.subject} ${ticket.ticketNumber}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const openTickets = tickets.filter(
    (ticket) => ticket.status === "Open"
  ).length;

  const progressTickets = tickets.filter(
    (ticket) => ticket.status === "In Progress"
  ).length;

  const resolvedTickets = tickets.filter(
    (ticket) => ticket.status === "Resolved"
  ).length;

  return (
    <div className="support-page">
      <div className="support-header">
        <div>
          <h1>Customer Support</h1>
          <p>Manage customer queries and support tickets.</p>
        </div>
      </div>

      <div className="support-stats">
        <div className="support-stat-card">
          <Headset />
          <div>
            <span>Total Tickets</span>
            <h2>{tickets.length}</h2>
          </div>
        </div>

        <div className="support-stat-card">
          <MessageCircle />
          <div>
            <span>Open Tickets</span>
            <h2>{openTickets}</h2>
          </div>
        </div>

        <div className="support-stat-card">
          <MessageCircle />
          <div>
            <span>In Progress</span>
            <h2>{progressTickets}</h2>
          </div>
        </div>

        <div className="support-stat-card">
          <MessageCircle />
          <div>
            <span>Resolved</span>
            <h2>{resolvedTickets}</h2>
          </div>
        </div>
      </div>

      <div className="support-layout">
        <div className="support-form-card">
          <h2>Create Support Ticket</h2>

          <form onSubmit={addTicket}>
            <label>Customer Name</label>
            <input
              name="customer"
              value={form.customer}
              onChange={handleChange}
              placeholder="Enter customer name"
              required
            />

            <label>Ticket Subject</label>
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Describe the issue"
              required
            />

            <label>Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option>General</option>
              <option>Campaign Issue</option>
              <option>Billing</option>
              <option>Technical</option>
              <option>Account</option>
            </select>

            <label>Priority</label>
            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <button type="submit" className="support-add-btn">
              <Plus size={18} />
              Create Ticket
            </button>
          </form>
        </div>

        <div className="support-list-card">
          <div className="support-list-header">
            <h2>Support Tickets</h2>

            <div className="support-search">
              <Search size={18} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tickets..."
              />
            </div>
          </div>

          <div className="support-table-wrapper">
            <table className="support-table">
              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Customer</th>
                  <th>Subject</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredTickets.map((ticket) => (
                  <tr key={ticket.id}>
                    <td>{ticket.ticketNumber}</td>
                    <td>{ticket.customer}</td>
                    <td>
                      <strong>{ticket.subject}</strong>
                      <small>{ticket.category}</small>
                    </td>

                    <td>
                      <span
                        className={`support-priority ${ticket.priority.toLowerCase()}`}
                      >
                        {ticket.priority}
                      </span>
                    </td>

                    <td>
                      <select
                        className={`support-status ${ticket.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                        value={ticket.status}
                        onChange={(e) =>
                          updateStatus(ticket.id, e.target.value)
                        }
                      >
                        <option>Open</option>
                        <option>In Progress</option>
                        <option>Resolved</option>
                      </select>
                    </td>

                    <td>{ticket.createdAt}</td>

                    <td>
                      <button
                        className="support-delete-btn"
                        onClick={() => deleteTicket(ticket.id)}
                        title="Delete ticket"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredTickets.length === 0 && (
                  <tr>
                    <td colSpan="7" className="support-empty">
                      No support tickets found.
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

export default CustomerSupport;