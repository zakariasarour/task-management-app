
import { useDispatch } from "react-redux";
import { deleteTask, toggleTask } from "../features/tasks/taskSlice";

function TaskCard({ task, onEdit }) {
    const dispatch = useDispatch();

    return (
        <div className={`task-card ${task.completed ? "completed" : ""}`}>
            <div className="task-info">
                <h3>{task.title}</h3>

                <span className={`status ${task.completed ? "done" : "pending"}`}>
                    {task.completed ? "Completed" : "Pending"}
                </span>
            </div>

            <div className="task-actions">
                <button onClick={() => dispatch(toggleTask(task.id))}>
                    {task.completed ? "Undo" : "Complete"}
                </button>

                {onEdit && (
                    <button onClick={() => onEdit(task)}>
                        Edit
                    </button>
                )}

                <button
        onClick={() => {
        const confirmation = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (confirmation) {
            dispatch(deleteTask(task.id));
        }}}>
    Delete
     </button>
            </div>
        </div>
    );
}

export default TaskCard;
