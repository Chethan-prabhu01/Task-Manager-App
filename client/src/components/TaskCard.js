import React, { useState } from "react";

const STATUSES = ["Todo", "In Progress", "Done"];

const TaskCard = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDesc, setEditDesc] = useState(task.description || "");
  const [loading, setLoading] = useState(false);

  const handleStatusChange = async (e) => {
    setLoading(true);
    await onUpdate(task._id, { status: e.target.value });
    setLoading(false);
  };

  const handleSaveEdit = async () => {
    if (!editTitle.trim()) return;
    setLoading(true);
    await onUpdate(task._id, { title: editTitle.trim(), description: editDesc.trim() });
    setIsEditing(false);
    setLoading(false);
  };

  const handleDelete = async () => {
    if (window.confirm("Delete this task?")) {
      setLoading(true);
      await onDelete(task._id);
    }
  };

  const statusClass = task.status.toLowerCase().replace(" ", "-");

  return (
    <div className={`task-card status-${statusClass} ${loading ? "loading" : ""}`}>
      <div className={`status-dot dot-${statusClass}`} />
      {isEditing ? (
        <div className="task-edit-form">
          <input
            className="edit-input"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Task title"
            autoFocus
          />
          <textarea
            className="edit-textarea"
            value={editDesc}
            onChange={(e) => setEditDesc(e.target.value)}
            placeholder="Description (optional)"
            rows={2}
          />
          <div className="edit-actions">
            <button className="btn-save" onClick={handleSaveEdit} disabled={loading}>Save</button>
            <button className="btn-cancel" onClick={() => { setIsEditing(false); setEditTitle(task.title); setEditDesc(task.description || ""); }}>Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <div className="task-content">
            <h4 className="task-title">{task.title}</h4>
            {task.description && <p className="task-desc">{task.description}</p>}
          </div>
          <div className="task-footer">
            <select
              className={`status-select status-${statusClass}`}
              value={task.status}
              onChange={handleStatusChange}
              disabled={loading}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <div className="task-actions">
              <button className="btn-icon btn-edit" onClick={() => setIsEditing(true)} title="Edit">✎</button>
              <button className="btn-icon btn-delete" onClick={handleDelete} disabled={loading} title="Delete">✕</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default TaskCard;
