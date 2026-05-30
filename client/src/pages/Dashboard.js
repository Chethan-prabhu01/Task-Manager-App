import React, { useState, useEffect, useCallback } from "react";
import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import { fetchTasks, createTask, updateTask, deleteTask } from "../services/taskService";
import "../css/Dashboard.css";

const COLUMNS = [
  { key: "Todo", label: "Todo", emoji: "○" },
  { key: "In Progress", label: "In Progress", emoji: "◑" },
  { key: "Done", label: "Done", emoji: "●" },
];

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  const loadTasks = useCallback(async () => {
    try {
      setError("");
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load tasks. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  const handleAdd = async (taskData) => {
    const newTask = await createTask(taskData);
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleUpdate = async (id, updates) => {
    const updated = await updateTask(id, updates);
    setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  const getByStatus = (status) => tasks.filter((t) => t.status === status);

  return (
    <div className="dashboard-layout">
      <Navbar />
      <main className="dashboard-main">
        <div className="dashboard-header">
          <div>
            <h2 className="dashboard-title">My Board</h2>
            <p className="dashboard-subtitle">
              {tasks.length} task{tasks.length !== 1 ? "s" : ""} total
            </p>
          </div>
          <button className="btn-new-task" onClick={() => setShowForm(true)}>
            <span>+</span> New Task
          </button>
        </div>

        {error && (
          <div className="alert-error board-error">
            {error}
            <button onClick={loadTasks} className="retry-btn">Retry</button>
          </div>
        )}

        {loading ? (
          <div className="board-loading">
            {[1, 2, 3].map((i) => (
              <div key={i} className="skeleton-col">
                <div className="skeleton-header" />
                {[1, 2].map((j) => <div key={j} className="skeleton-card" />)}
              </div>
            ))}
          </div>
        ) : (
          <div className="board">
            {COLUMNS.map(({ key, label, emoji }) => {
              const colTasks = getByStatus(key);
              return (
                <div key={key} className={`board-col col-${key.toLowerCase().replace(" ", "-")}`}>
                  <div className="col-header">
                    <span className="col-emoji">{emoji}</span>
                    <span className="col-label">{label}</span>
                    <span className="col-count">{colTasks.length}</span>
                  </div>
                  <div className="col-tasks">
                    {colTasks.length === 0 ? (
                      <div className="empty-col">No tasks here</div>
                    ) : (
                      colTasks.map((task) => (
                        <TaskCard
                          key={task._id}
                          task={task}
                          onUpdate={handleUpdate}
                          onDelete={handleDelete}
                        />
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {showForm && <TaskForm onAdd={handleAdd} onClose={() => setShowForm(false)} />}
    </div>
  );
};

export default Dashboard;
