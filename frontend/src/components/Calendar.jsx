import React, { useState } from "react";
import { CalendarDays, Plus, Trash2, Clock } from "lucide-react";

function Calendar() {
  const [events, setEvents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("campaignEvents") || "[]");
    } catch {
      return [];
    }
  });

  const [form, setForm] = useState({
    title: "",
    date: "",
    platform: "Instagram",
    time: "10:00",
  });

  const saveEvents = (updatedEvents) => {
    setEvents(updatedEvents);
    localStorage.setItem("campaignEvents", JSON.stringify(updatedEvents));
  };

  const handleAddEvent = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.date) {
      alert("Please enter campaign title and date.");
      return;
    }

    const newEvent = {
      id: Date.now(),
      ...form,
    };

    saveEvents([...events, newEvent]);

    setForm({
      title: "",
      date: "",
      platform: "Instagram",
      time: "10:00",
    });
  };

  const deleteEvent = (id) => {
    saveEvents(events.filter((event) => event.id !== id));
  };

  const sortedEvents = [...events].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  return (
    <div className="calendar-page">
      <div className="calendar-header">
        <div>
          <h1>Campaign Calendar</h1>
          <p>Plan and organize your marketing activities.</p>
        </div>

        <CalendarDays size={30} color="#f97316" />
      </div>

      <div className="calendar-form-card">
        <h2>
          <Plus size={20} />
          Schedule Campaign
        </h2>

        <form onSubmit={handleAddEvent}>
          <label>Campaign Title</label>
          <input
            type="text"
            placeholder="Enter campaign title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
            required
          />

          <label>Campaign Date</label>
          <input
            type="date"
            value={form.date}
            onChange={(e) =>
              setForm({ ...form, date: e.target.value })
            }
            required
          />

          <label>Platform</label>
          <select
            value={form.platform}
            onChange={(e) =>
              setForm({ ...form, platform: e.target.value })
            }
          >
            <option>Instagram</option>
            <option>Facebook</option>
            <option>Google Ads</option>
            <option>YouTube</option>
            <option>LinkedIn</option>
          </select>

          <label>Schedule Time</label>
          <input
            type="time"
            value={form.time}
            onChange={(e) =>
              setForm({ ...form, time: e.target.value })
            }
            required
          />

          <button type="submit" className="calendar-add-btn">
            <Plus size={17} />
            Add Schedule
          </button>
        </form>
      </div>

      <div className="calendar-events-card">
        <h2>Scheduled Campaigns</h2>

        {sortedEvents.length === 0 ? (
          <div className="calendar-empty">
            <CalendarDays size={35} />
            <p>No campaigns scheduled yet.</p>
          </div>
        ) : (
          <div className="calendar-events-list">
            {sortedEvents.map((event) => (
              <div className="calendar-event" key={event.id}>
                <div className="calendar-event-date">
                  <strong>
                    {new Date(event.date + "T00:00:00").getDate()}
                  </strong>
                  <span>
                    {new Date(event.date + "T00:00:00").toLocaleString(
                      "en-IN",
                      { month: "short" }
                    )}
                  </span>
                </div>

                <div className="calendar-event-info">
                  <h3>{event.title}</h3>
                  <p>{event.platform}</p>
                  <span>
                    <Clock size={14} />
                    {event.time}
                  </span>
                </div>

                <button
                  className="calendar-delete-btn"
                  onClick={() => deleteEvent(event.id)}
                  title="Delete schedule"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Calendar;