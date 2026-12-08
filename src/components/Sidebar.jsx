import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h3>TaskFlow</h3>

      <ul>
        <li>
          <Link to="/" className="nav-link">
            Dashboard
          </Link>
        </li>

        <li>
          <li>
            <Link to="/all-tasks" className="nav-link">
              All Tasks
            </Link>
          </li>
          <Link to="/add-task" className="nav-link">
            Add Task
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
