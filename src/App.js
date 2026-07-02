import { useState } from "react";
import "./App.css";

import Header from "./components/Header/Header";
import DashboardCards from "./components/DashboardCards/DashboardCards";
import AddTask from "./components/AddTask/AddTask";
import TaskList from "./components/TaskList/TaskList";

function App() {

  const [tasks, setTasks] = useState([]);

  return (
    <div className="app">

      <Header />

      <DashboardCards tasks={tasks} />
      
      <AddTask
        tasks={tasks}
        setTasks={setTasks}
      />

      <TaskList
        tasks={tasks}
        setTasks={setTasks}
      />

    </div>
  );
}

export default App;