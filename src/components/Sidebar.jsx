import { NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome } from "@fortawesome/free-solid-svg-icons";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { faDashboard } from "@fortawesome/free-solid-svg-icons";

const Sidebar = ({ collapsed }) => {
  return (
    <div
      className="bg-dark text-white p-3 position-fixed vh-100"
      style={{
        width: collapsed ? '80px' : '250px',
        transition: 'all 0.3s',
      }}
    >
      <h5 className="text-center">
        {collapsed ? 'AP' : 'Admin Panel'}
      </h5>

      <ul className="nav flex-column mt-4">

        <li className="nav-item">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? 'nav-link text-warning'
                : 'nav-link text-white'
            }
          >
            {collapsed ? <FontAwesomeIcon icon={faHome} /> : 'Dashboard'}
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink
            to="/users"
            className={({ isActive }) =>
              isActive
                ? 'nav-link text-warning'
                : 'nav-link text-white'
            }
          >
            {collapsed ? <FontAwesomeIcon icon={faUser} /> : 'Users'}
          </NavLink>
        </li>

        <li className="nav-item">
          <NavLink
            to="/reports"
            className={({ isActive }) =>
              isActive
                ? 'nav-link text-warning'
                : 'nav-link text-white'
            }
          >
            {collapsed ? <FontAwesomeIcon icon={faDashboard} /> : 'Reports'}
          </NavLink>
        </li>

      </ul>
    </div>
  );
};

export default Sidebar;
