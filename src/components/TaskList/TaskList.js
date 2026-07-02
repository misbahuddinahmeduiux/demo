import "./TaskList.css";

function TaskList({ tasks, setTasks }) {

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const completeTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: true }
          : task
      )
    );
  };

  const updateTask = (id) => {

    const newTitle = prompt("Update Task");

    if (!newTitle) return;

    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, title: newTitle }
          : task
      )
    );

  };

  return (

    <div className="task-list">

      <h2>Your Tasks</h2>

      {
        tasks.length === 0 ?

          <p>No Tasks Yet...</p>

          :

          tasks.map(task => (

            <div
              key={task.id}
              className={`task-row ${task.completed ? "completed" : ""}`}
            >

              <span>{task.title}</span>

              <div>

                <button
                  disabled={task.completed}
                  onClick={() => updateTask(task.id)}
                >
                  Update
                </button>

                <button
                  disabled={task.completed}
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>

                <button
                  disabled={task.completed}
                  onClick={() => completeTask(task.id)}
                >
                  Complete
                </button>

              </div>

            </div>

          ))
      }

    </div>

  );

}

export default TaskList;