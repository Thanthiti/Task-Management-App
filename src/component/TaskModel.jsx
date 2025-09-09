import style from "../css/TaskModel.module.css"
import format from "date-fns/format";

export default function TaskModel({ task ,onClose,onDelete }) {
     if (!task) return null; // กัน undefined

     // Format dueDate สวย ๆ
     let formattedDueDate = "No due date";
     if (task.due_date) {
       const dateObj = new Date(task.due_date);
       if (!isNaN(dateObj)) {
         formattedDueDate = format(dateObj, "dd MMM yyyy HH:mm"); 
       }
     }

    return (
      <div className={style.overlay}>
        <div className={style.modal}>
          <h2>{task.title}</h2>
          <p>
            <b>Status:</b> {task.status}
          </p>
          <p>
            <b>Description:</b> {task.description || "No description"}
          </p>
          <p>
            <b>
              <b>Due Date:</b> {formattedDueDate}
            </b>
          </p>

          <div className={style.actions}>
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