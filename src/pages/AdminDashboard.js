import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Dashboard from "../components/Dashboard";
import Users from "../components/Users";
import Services from "../components/Services";
import Bookings from "../components/Bookings";
import Growth from "../components/Growth";
import Profile from "../components/Profile";

function AdminDashboard() {
  return (
    <div style={{ display: "flex" }}>
      
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Navigate to="dashboard" />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="services" element={<Services />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="growth" element={<Growth />} />
          <Route path="profile" element={<Profile />} />
        </Routes>
      </div>

    </div>
  );
}

export default AdminDashboard;