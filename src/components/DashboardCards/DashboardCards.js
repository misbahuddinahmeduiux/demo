import "./DashboardCards.css";

function DashboardCards({ tasks }) {

  const total = tasks.length;

  const completed = tasks.filter(task => task.completed).length;

  const pending = total - completed;

  return (
    <div className="cards">

      <div className="card">
        <h3>Total Tasks</h3>
        <h2>{total}</h2>
      </div>

      <div className="card">
        <h3>Completed</h3>
        <h2>{completed}</h2>
      </div>

      <div className="card">
        <h3>Pending</h3>
        <h2>{pending}</h2>
      </div>

    </div>
  );
}

export default DashboardCards;