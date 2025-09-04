import { useState } from "react";
import style from "../css/AddTask.module.css";

export default function AddTask({ BASE_URL , onTaskAdded }) {
  const [taskInput, setTaskInput] = useState({
    title: "",
    description: "",
    due_Date: "",
  });

  const [error, setError] = useState("");

  const handleTaskInput = (e) => {
    const { name, value } = e.target;
    setTaskInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlerAddTask = async () => {
    setError(""); 

    if (!taskInput.title || !taskInput.due_Date) {
      setError("Please fill in all required fields");
      return;
    }

    const now = new Date();
    const selectedDate = new Date(taskInput.due_Date);

    if (selectedDate < now) {
      setError("Cannot select past date and time");
      return;
    }

    const isoDate = new Date(taskInput.due_Date)
      .toISOString()
      .replace(".000", "");
    const newTaskInput = {
      title: taskInput.title,
      description: taskInput.description,
      due_Date: isoDate,
    };

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${BASE_URL}/task`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newTaskInput),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      console.log(data);

      onTaskAdded(data);
    } catch (error) {
      console.error(error);
      setError("Something went wrong, please try again");
    }

    setTaskInput({
      title: "",
      description: "",
      due_Date: "",
    });
  };

  const currentDateTime = new Date().toISOString().slice(0, 16);

  return (
    <div className={style.inputcontainer}>
      <input
        className={style.input}
        type="text"
        placeholder="Title"
        name="title"
        value={taskInput.title}
        onChange={handleTaskInput}
        required
      />
      <input
        className={style.input}
        type="text"
        placeholder="Description"
        name="description"
        value={taskInput.description}
        onChange={handleTaskInput}
        required
      />
      <input
        className={style.input}
        type="datetime-local"
        name="due_Date"
        value={taskInput.due_Date}
        onChange={handleTaskInput}
        min={currentDateTime} 
        required
      />

      {/* แสดง error */}
      {error && <p style={{ color: "red", marginTop: "8px" }}>{error}</p>}

      <button className={style.input} onClick={handlerAddTask}>
        Add Task
      </button>
    </div>
  );
}
