
import { useState } from "react";
import { useSelector } from "react-redux";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

function AllTasks() {
    const tasks = useSelector(state => state.tasks.tasks);

    const [editingTask, setEditingTask] = useState(null);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesFilter =
            filter === "all" ||
            (filter === "completed" && task.completed) ||
            (filter === "pending" && !task.completed);

        return matchesSearch && matchesFilter;
    });

    return (
        <div>
            <h1>All Tasks</h1>

            <TaskForm
                editingTask={editingTask}
                setEditingTask={setEditingTask}
            />

            <input
                type="text"
                placeholder="Search a task..."
                value={search}
                onChange={e => setSearch(e.target.value)}
            />

            <select
                value={filter}
                onChange={e => setFilter(e.target.value)}
            >
                <option value="all">All Tasks</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
            </select>

            {filteredTasks.length === 0 ? (
                <p>No tasks found</p>
            ) : (
                filteredTasks.map(task => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onEdit={setEditingTask}
                    />
                ))
            )}
        </div>
    );
}

export default AllTasks;
