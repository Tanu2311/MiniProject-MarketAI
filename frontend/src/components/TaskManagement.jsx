import React, { useEffect, useState } from "react";
import { Plus, Trash2, Search, CheckSquare } from "lucide-react";

const STORAGE_KEY = "marketingTasks";

function TaskManagement() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    title: "",
    assignedTo: "",
    deadline: "",
    priority: "Medium",
    status: "Pending",
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addTask = (e) => {
    e.preventDefault();

    const newTask = {
      id: Date.now(),
      ...form,
    };

    setTasks((prev) => [newTask, ...prev]);

    setForm({
      title: "",
      assignedTo: "",
      deadline: "",
      priority: "Medium",
      status: "Pending",
    });
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const updateStatus = (id, status) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) =>
    `${task.title} ${task.assignedTo}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  return (
    <div className="task-management">
      <div className="task-header">
        <div>
          <h1>Task Management</h1>
          <p>Organize tasks and track your marketing team's progress.</p>
        </div>
      </div>

      <div className="task-stats">
        <div className="task-stat-card">
          <CheckSquare />
          <div>
            <span>Total Tasks</span>
            <h2>{tasks.length}</h2>
          </div>
        </div>

        <div className="task-stat-card">
          <CheckSquare />
          <div>
            <span>Pending</span>
            <h2>{pendingTasks}</h2>
          </div>
        </div>

        <div className="task-stat-card">
          <CheckSquare />
          <div>
            <span>In Progress</span>
            <h2>{inProgressTasks}</h2>
          </div>
        </div>

        <div className="task-stat-card">
          <CheckSquare />
          <div>
            <span>Completed</span>
            <h2>{completedTasks}</h2>
          </div>
        </div>
      </div>

      <div className="task-layout">
        <div className="task-form-card">
          <h2>Create New Task</h2>

          <form onSubmit={addTask}>
            <label>Task Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter task title"
              required
            />

            <label>Assigned To</label>
            <input
              name="assignedTo"
              value={form.assignedTo}
              onChange={handleChange}
              placeholder="Team member name"
              required
            />

            <label>Deadline</label>
            <input
              type="date"
              name="deadline"
              value={form.deadline}
              onChange={handleChange}
              required
            />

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

            <button type="submit" className="task-add-btn">
              <Plus size={18} />
              Add Task
            </button>
          </form>
        </div>

        <div className="task-list-card">
          <div className="task-list-header">
            <h2>All Tasks</h2>

            <div className="task-search">
              <Search size={18} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tasks..."
              />
            </div>
          </div>

          <div className="task-table-wrapper">
            <table className="task-table">
              <thead>
                <tr>
                  <th>Task</th>
                  <th>Assigned To</th>
                  <th>Deadline</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredTasks.map((task) => (
                  <tr key={task.id}>
                    <td>
                      <strong>{task.title}</strong>
                    </td>

                    <td>{task.assignedTo}</td>
                    <td>{task.deadline}</td>

                    <td>
                      <span
                        className={`task-priority ${task.priority.toLowerCase()}`}
                      >
                        {task.priority}
                      </span>
                    </td>

                    <td>
                      <select
                        className={`task-status ${task.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                        value={task.status}
                        onChange={(e) =>
                          updateStatus(task.id, e.target.value)
                        }
                      >
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>
                    </td>

                    <td>
                      <button
                        className="task-delete-btn"
                        onClick={() => deleteTask(task.id)}
                        title="Delete task"
                      >
                        <Trash2 size={17} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredTasks.length === 0 && (
                  <tr>
                    <td colSpan="6" className="task-empty">
                      No tasks found. Create your first task!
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

export default TaskManagement;
