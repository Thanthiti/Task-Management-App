import { useEffect , useState } from "react";
import AddTask from "./AddTask.jsx" 
import Task from "./Task.jsx"
import TaskModel from "./TaskModel.jsx"
import style from "../css/Dashboard.module.css"


export default function Dashborad({BASE_URL}) {

    const [tasks, setTask] = useState([]);
    const [selectedTask, setSelectedTask] = useState(null);

    const fetchTask = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${BASE_URL}/task`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        if (!response.ok) throw new Error("Network response was not ok");

        const res = await response;
        const data = await res.json();
        
        if (Array.isArray(data)) setTask(data);
        else if (data.tasks && Array.isArray(data.tasks)) setTask(data.tasks);
        else setTask([]);
      } catch (error) {
        console.log(error);
        setTask([]);
      }
    };

    const fetchDetail = async(id) =>{
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${BASE_URL}/task/${id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        if (!response.ok) throw new Error("Network response was not ok");
        const res = await response;
        const data = await res.json();
        setSelectedTask(data);
      } catch (error) {
        console.log(error);
      }
    }

const handleUpdateTask = async (updatedTask) => {
  console.log("Dashboard" , updatedTask);
  try {
    const token = localStorage.getItem("token");
    const response = await fetch(`${BASE_URL}/task/${updatedTask.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(updatedTask),
    });
    if (!response.ok) throw new Error("Network response was not ok");
    const data = await response.json();
    await fetchTask();

    setTask((prev) => prev.map((task) => (task.id === data.id ? data : task)));
    setSelectedTask(data);
    return true;
  } catch (error) {
    console.error(error);
  }
};

  
    const handleDeleteTask = async (id) => {
      try {
        const token = localStorage.getItem("token");
        await fetch(`${BASE_URL}/task/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        });
        setTask((prev) => prev.filter((t) => t.id !== id));
        handleCloseModal();
      } catch (error) {
        console.error("Delete failed:", error);
      }
    };

    const handleTaskClick = async (id) => {
       console.log("Clicked Task ID:", id);
      const detail = await fetchDetail(id);
      if (detail) setSelectedTask(detail);
    };


    const handleCloseModal = () => {
      setSelectedTask(null);
    };

    useEffect(() => {
      fetchTask();
    }, []);
    const handleTaskadded = async () => {
      fetchTask();
    };
    
    return (
      <div>
        <div className={style.forminputTaskWrapper}>
          <AddTask BASE_URL={BASE_URL} onTaskAdded={handleTaskadded} />
        </div>
        <div className={style.formTakWrapper}>
          <Task task={tasks} onTaskClick={handleTaskClick} />
        </div>

        {selectedTask && (
          <TaskModel
            task={selectedTask}
            onClose={handleCloseModal}
            onDelete={handleDeleteTask}
            onUpdate={handleUpdateTask}
          />
        )}

      </div>
    );
}

