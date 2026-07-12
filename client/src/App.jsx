import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Vehicles from "./pages/Vehicles";
import Drivers from "./pages/Drivers";
import Trips from "./pages/Trips";
import Maintenance from "./pages/Maintenance";
import Expenses from "./pages/Expenses";
import FuelLogs from "./pages/FuelLogs";
import Reports from "./pages/Reports";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      {/* Login */}
      <Route path="/" element={<Login />} />

      {/* Dashboard */}
     <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

      {/* Vehicles */}
    <Route
  path="/vehicles"
  element={
    <ProtectedRoute>
      <Vehicles />
    </ProtectedRoute>
  }
/>

      {/* Drivers */}
     <Route
  path="/drivers"
  element={
    <ProtectedRoute>
      <Drivers />
    </ProtectedRoute>
  }
/>

      {/* Trips */}
<Route
  path="/trips"
  element={
    <ProtectedRoute>
      <Trips />
    </ProtectedRoute>
  }
/>

      {/* Maintenance */}
   <Route
  path="/maintenance"
  element={
    <ProtectedRoute>
      <Maintenance />
    </ProtectedRoute>
  }
/>

      {/* Expenses */}
    <Route
  path="/expenses"
  element={
    <ProtectedRoute>
      <Expenses />
    </ProtectedRoute>
  }
/>
<Route
  path="/fuel"
  element={
    <ProtectedRoute>
      <FuelLogs />
    </ProtectedRoute>
  }
/>

      {/* Default Redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />

  <Route
  path="/reports"
  element={
    <ProtectedRoute>
      <Reports />
    </ProtectedRoute>
  }
/>


    </Routes>
  );
}

export default App;