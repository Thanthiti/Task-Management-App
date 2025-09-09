import style from "../css/Task.module.css";

export default function Task({ task = [] , onTaskClick }) {
  if (task.length === 0) {
    return (
      <div className={style.task}>
        <p>No tasks found.</p>
      </div>
    );
  }

  return (
    <div className={style.task}>
      {task.map((t,index) => {
        const statusText = t.status ?? "pending";
        const statusClass =
          style[statusText.replace(/\s/g, "").toLowerCase()] || "";
        return (
          <div key={index} className={`${style.taskCard} ${statusClass}`}
            onClick={() => onTaskClick(t.id)}>
            <h3 className={style.title}>{t.title}</h3>
            <p className={`${style.status} ${statusClass}`}>{t.status}</p>
          </div>
        );
      })}
    </div>
  );
}
