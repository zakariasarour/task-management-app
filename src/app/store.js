
import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "../features/tasks/taskSlice";

// Récupérer les tâches sauvegardées
const savedTasks = localStorage.getItem("tasks");

export const store = configureStore({
    reducer: {
        tasks: taskReducer
    },
    preloadedState: savedTasks
        ? { tasks: { tasks: JSON.parse(savedTasks) } }
        : undefined
});

// Sauvegarder les tâches à chaque modification
store.subscribe(() => {
    const tasks = store.getState().tasks.tasks;
    localStorage.setItem("tasks", JSON.stringify(tasks));
});
