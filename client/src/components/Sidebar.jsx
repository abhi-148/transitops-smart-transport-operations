import { Link } from "react-router-dom";
import {
  FaTachometerAlt,
  FaTruck,
  FaUserTie,
  FaRoute,
  FaTools,
  FaMoneyBillWave,
  FaGasPump,
  FaSignOutAlt,
} from "react-icons/fa";

const role = localStorage.getItem("role");

function Sidebar() {
  return (
    <div className="w-64 bg-indigo-700 text-white min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-8">TransitOps</h1>

      <nav className="space-y-4">
        <Link className="flex items-center gap-3 hover:text-yellow-300" to="/dashboard">
          <FaTachometerAlt /> Dashboard
        </Link>

        {(role === "Admin" || role === "Fleet Manager") && (
  <Link className="flex items-center gap-3 hover:text-yellow-300" to="/vehicles">
    <FaTruck /> Vehicles
  </Link>
)}

       {(role === "Admin" || role === "Fleet Manager") && (
  <Link className="flex items-center gap-3 hover:text-yellow-300" to="/drivers">
    <FaUserTie /> Drivers
  </Link>
)}

      {(role === "Admin" || role === "Fleet Manager") && (
  <Link className="flex items-center gap-3 hover:text-yellow-300" to="/trips">
    <FaRoute /> Trips
  </Link>
)}

       {(role === "Admin" || role === "Safety Officer") && (
  <Link className="flex items-center gap-3 hover:text-yellow-300" to="/maintenance">
    <FaTools /> Maintenance
  </Link>
)}

       {(role === "Admin" || role === "Financial Analyst") && (
  <Link className="flex items-center gap-3 hover:text-yellow-300" to="/expenses">
    <FaMoneyBillWave /> Expenses
  </Link>
)}

<Link
  className="flex items-center gap-3 hover:text-yellow-300"
  to="/fuel"
>
  <FaGasPump /> Fuel Logs
</Link>

   {(role === "Admin" || role === "Financial Analyst") && (
  <Link
    className="flex items-center gap-3 hover:text-yellow-300"
    to="/reports"
  >
    📊 Reports
  </Link>
)}

        <button
  onClick={() => {
    localStorage.clear();
    window.location.href = "/";
  }}
  className="flex items-center gap-3 mt-8 hover:text-red-300"
>
  <FaSignOutAlt /> Logout
</button>
      </nav>
    </div>
  );
}

export default Sidebar;