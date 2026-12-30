
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addTask, updateTask } from "../features/tasks/taskSlice";

function TaskForm({ editingTask, setEditingTask }) {
    const [title, setTitle] = useState("");
    const dispatch = useDispatch();

    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
        } else {
            setTitle("");
        }
    }, [editingTask]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (title.trim() === "") return;

        if (editingTask) {
            dispatch(updateTask({
                id: editingTask.id,
                title: title
            }));

            setEditingTask(null);

        } else {
            dispatch(addTask(title));
        }

        setTitle("");
    };

    return (
        <form onSubmit={handleSubmit}>

            <input
                type="text"
                placeholder="Enter a task..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <button type="submit">
                {editingTask ? "Update Task" : "Add Task"}
            </button>

        </form>
    );
}

export default TaskForm;
