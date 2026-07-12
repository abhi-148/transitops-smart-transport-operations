import { Link, useLocation } from "react-router-dom";
import {
  FaTachometerAlt,
  FaTruck,
  FaUserTie,
  FaRoute,
  FaTools,
  FaMoneyBillWave,
  FaGasPump,
  FaFolderOpen,
  FaSignOutAlt,
  FaTimes,
} from "react-icons/fa";

const role = localStorage.getItem("role");

function Sidebar({ open, setOpen }) {
  const location = useLocation();

  const menuClass = (path) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
      location.pathname === path
        ? "bg-white text-indigo-700 shadow-lg font-semibold"
        : "hover:bg-indigo-600 hover:translate-x-1"
    }`;

  return (
    <>
      <div
        className={`
        fixed top-0 left-0 z-50
        w-64 h-screen
        bg-gradient-to-b from-indigo-800 to-indigo-600
        text-white shadow-2xl
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
      `}
      >
        {/* Header */}

        <div className="flex justify-between items-center p-6 border-b border-indigo-500">

          <div>
            <h1 className="text-2xl font-bold">
              🚛 TransitOps
            </h1>

            <p className="text-xs text-indigo-200 mt-1">
              Smart Transport
            </p>
          </div>

          <button
            className="lg:hidden text-2xl"
            onClick={() => setOpen(false)}
          >
            <FaTimes />
          </button>

        </div>

        {/* Menu */}

        <nav className="p-5 space-y-2">

          <Link
            to="/dashboard"
            className={menuClass("/dashboard")}
            onClick={() => setOpen(false)}
          >
            <FaTachometerAlt />
            Dashboard
          </Link>

          {(role === "Admin" || role === "Fleet Manager") && (
            <Link
              to="/vehicles"
              className={menuClass("/vehicles")}
              onClick={() => setOpen(false)}
            >
              <FaTruck />
              Vehicles
            </Link>
          )}

          {(role === "Admin" || role === "Fleet Manager") && (
            <Link
              to="/drivers"
              className={menuClass("/drivers")}
              onClick={() => setOpen(false)}
            >
              <FaUserTie />
              Drivers
            </Link>
          )}

          {(role === "Admin" || role === "Fleet Manager") && (
            <Link
              to="/trips"
              className={menuClass("/trips")}
              onClick={() => setOpen(false)}
            >
              <FaRoute />
              Trips
            </Link>
          )}

          {(role === "Admin" || role === "Safety Officer") && (
            <Link
              to="/maintenance"
              className={menuClass("/maintenance")}
              onClick={() => setOpen(false)}
            >
              <FaTools />
              Maintenance
            </Link>
          )}

          {(role === "Admin" || role === "Financial Analyst") && (
            <Link
              to="/expenses"
              className={menuClass("/expenses")}
              onClick={() => setOpen(false)}
            >
              <FaMoneyBillWave />
              Expenses
            </Link>
          )}

          <Link
            to="/fuel"
            className={menuClass("/fuel")}
            onClick={() => setOpen(false)}
          >
            <FaGasPump />
            Fuel Logs
          </Link>

          {(role === "Admin" || role === "Financial Analyst") && (
            <Link
              to="/reports"
              className={menuClass("/reports")}
              onClick={() => setOpen(false)}
            >
              📊 Reports
            </Link>
          )}

          <Link
            to="/documents"
            className={menuClass("/documents")}
            onClick={() => setOpen(false)}
          >
            <FaFolderOpen />
            Documents
          </Link>

        </nav>

        {/* Footer */}

        <div className="absolute bottom-0 left-0 w-full p-5 border-t border-indigo-500">

          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/";
            }}
            className="flex items-center justify-center gap-3 w-full bg-red-500 hover:bg-red-600 py-3 rounded-xl transition"
          >
            <FaSignOutAlt />
            Logout
          </button>

        </div>
      </div>
    </>
  );
}

export default Sidebar;