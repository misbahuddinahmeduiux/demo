import { useState } from "react";
import "./AddTask.css";

function AddTask({ tasks, setTasks }) {

  const [task, setTask] = useState("");

  const addTask = () => {

    if(task.trim() === ""){
      return;
    }

    const newTask = {
      id: Date.now(),
      title: task,
      completed: false
    };

    setTasks([...tasks, newTask]);

    setTask("");

  };

  return (

    <div className="add-task">

      <input
        type="text"
        placeholder="Enter your task..."
        value={task}
        onChange={(e)=>setTask(e.target.value)}
      />

      <button onClick={addTask}>
        Add Task
      </button>

    </div>

  );

}

export default AddTask;