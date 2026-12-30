
import { useSelector } from "react-redux";

function Dashboard() {

    const tasks = useSelector(state => state.tasks.tasks);

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    return (
        <div className="dashboard">

            <h1>Dashboard</h1>

            <p>Welcome to your Task Manager</p>

            <div className="stats">

                <div className="stat-card">
                    <h3>Total Tasks</h3>
                    <h2>{total}</h2>
                </div>

                <div className="stat-card">
                    <h3>Completed</h3>
                    <h2>{completed}</h2>
                </div>

                <div className="stat-card">
                    <h3>Pending</h3>
                    <h2>{pending}</h2>
                </div>

            </div>

        </div>
    );
}

export default Dashboard;
