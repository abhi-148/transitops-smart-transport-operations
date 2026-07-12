import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Vehicles from "./pages/Vehicles";
import Drivers from "./pages/Drivers";
import Trips from "./pages/Trips";
import Maintenance from "./pages/Maintenance";
import Expenses from "./pages/Expenses";

function App() {
  return (
    <Routes>
      {/* Login */}
      <Route path="/" element={<Login />} />

      {/* Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* Vehicles */}
      <Route path="/vehicles" element={<Vehicles />} />

      {/* Drivers */}
      <Route path="/drivers" element={<Drivers />} />

      {/* Trips */}
      <Route path="/trips" element={<Trips />} />

      {/* Maintenance */}
      <Route path="/maintenance" element={<Maintenance />} />

      {/* Expenses */}
      <Route path="/expenses" element={<Expenses />} />

      {/* Default Redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;