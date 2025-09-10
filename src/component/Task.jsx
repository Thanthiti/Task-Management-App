import style from "../css/Task.module.css";

export default function Task({ task = [], onTaskClick }) {
  if (task.length === 0) {
    return (
      <div className={style.task}>
        <p>No tasks found.</p>
      </div>
    );
  }

  const statusMapping = {
    pending: "Pending",
    in_progress: "In Progress",
    completed: "Completed",
  };

  return (
    <div className={style.task}>
      {task.map((t, index) => {
        const statusKey = t.status ?? "pending";
        const statusText = statusMapping[statusKey] || statusKey;

        const statusClass =
          style[statusKey.replace(/\s/g, "").toLowerCase()] || "";

        return (
          <div
            key={t.id || index}
            className={`${style.taskCard} ${statusClass}`}
            onClick={() => onTaskClick(t.id)}
          >
            <h3 className={style.title}>{t.title}</h3>
            <p className={`${style.status} ${statusClass}`}>{statusText}</p>
          </div>
        );
      })}
    </div>
  );
}
