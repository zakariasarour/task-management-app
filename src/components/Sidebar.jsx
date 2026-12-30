
import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <aside className="sidebar">

            <h2>Task Manager</h2>

            <nav>

                <NavLink to="/">
                    Dashboard
                </NavLink>

                <NavLink to="/tasks">
                    All Tasks
                </NavLink>

                <NavLink to="/completed">
                    Completed Tasks
                </NavLink>

            </nav>

        </aside>
    );
}

export default Sidebar;
