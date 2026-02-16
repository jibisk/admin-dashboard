import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

const Layout = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="d-flex">
      <Sidebar collapsed={collapsed} />

      <div
        className="flex-grow-1 p-4"
        style={{
          marginLeft: collapsed ? '80px' : '250px',
          transition: 'all 0.3s',
          width: '100%',
        }}
      >
        {/* <button
          className="btn btn-outline-primary mb-3"
          onClick={() => setCollapsed(!collapsed)}
        >
          <FontAwesomeIcon icon={faBars} />
        </button> */}

        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
