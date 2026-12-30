
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import AllTasks from "./pages/AllTasks";
import CompletedTasks from "./pages/CompletedTasks";

function App() {
    return (
        <BrowserRouter>

            <div className="app-container">

                <Sidebar />

                <main className="main-content">

                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/tasks" element={<AllTasks />} />
                        <Route path="/completed" element={<CompletedTasks />} />
                    </Routes>

                </main>

            </div>

        </BrowserRouter>
    );
}

export default App;
