// src/App.js

import React from "react";
// src/App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import PatientDashboard from "./pages/PatientDashboard";
import HospitalDashboard from "./pages/HospitalDashboard";
import LabAdminDashboard from "./pages/LabAdminDashboard";
import InsuranceAdminDashboard from "./pages/InsuranceAdminDashboard"; // Assuming you have this page

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/patient" element={<PatientDashboard />} />
        <Route path="/hospital" element={<HospitalDashboard />} />
        <Route path="/labadmin" element={<LabAdminDashboard />} />
        <Route path="/insuranceadmin" element={<InsuranceAdminDashboard />} />
      </Routes>
    </Router>
  );
};

export default App;

