import { useState } from "react";
import style from "../css/TaskModel.module.css"


export default function TaskModel({ task, onClose, onDelete, onUpdate }) {
  const formatForInput = (dateString) => {
    if (!dateString) return "";
    const d = new Date(dateString);
    //yyyy-MM-ddTHH:mm
    return d.toISOString().slice(0, 16);
  };
  
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");
  const [status, setStatus] = useState(task.status);
  const [dueDate, setDueDate] = useState(
    task.due_date ? formatForInput(task.due_date) : ""
  );

   const currentDateTime = new Date().toISOString().slice(0, 16);
  

  const handleSave = async() => {
    console.log(dueDate);
    const isoDate = dueDate ? new Date(dueDate).toISOString() : null;
    console.log(isoDate);
    await onUpdate({
      ...task,
      title,
      description,
      status,
      due_date: isoDate || null,
    });
    onClose();
  };

  

  return (
    <div className={style.overlay}>
      <div className={style.modal}>
        <h2>Edit Task</h2>

        <div className={style.field}>
          <label>Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className={style.field}>
          <label>Description:</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className={style.field}>
          <label>Status:</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className={style.field}>
          <label>Due Date:</label>
          <input
            type="datetime-local"
            value={dueDate}
            min={currentDateTime}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <div className={style.actions}>
          <button onClick={handleSave}
          className={style.save}>
            Save
          </button>
          <button onClick={() => onDelete(task.id)} className={style.delete}>
            Delete
          </button>
          <button onClick={onClose} className={style.close}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
