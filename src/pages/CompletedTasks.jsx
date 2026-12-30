
import { useSelector } from "react-redux";
import TaskCard from "../components/TaskCard";

function CompletedTasks() {
    const tasks = useSelector(state => state.tasks.tasks);
    const completedTasks = tasks.filter(
        task => task.completed === true
    );

    return (
        <div>
            <h1>Completed Tasks</h1>

            {completedTasks.length === 0 ? (
                <p>No completed tasks</p>
            ) : (
                completedTasks.map(task => (
                    <TaskCard
                        key={task.id}
                        task={task}
                    />
                ))
            )}

        </div>
    );
}
export default CompletedTasks;
