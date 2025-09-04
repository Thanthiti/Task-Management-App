import AddTask from "./AddTask.jsx" 
import Task from "./Task.jsx"
import style from "../css/Dashboard.module.css"
import { useEffect , useState } from "react";

export default function Dashborad({BASE_URL}) {

    const [tasks, setTask] = useState([]);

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
          <Task task={tasks} />
        </div>
      </div>
    );
}

