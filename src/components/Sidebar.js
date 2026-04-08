import React from "react";
import { NavLink , useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Wrench,
  Calendar,
  TrendingUp,
  User,
  LogOut
} from "lucide-react";
import "../styles/sidebar.css";

function Sidebar() {
    const navigate = useNavigate();
  
    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/");
    };
  return (
    <div className="sidebar">
      <h2 className="logo">Admin<span>Panel</span></h2>

      <nav>
        <NavLink to="/admin/dashboard"><LayoutDashboard /> Dashboard</NavLink>
        <NavLink to="/admin/users"><Users /> Users</NavLink>
        <NavLink to="/admin/services"><Wrench /> Services</NavLink>
        <NavLink to="/admin/bookings"><Calendar /> Bookings</NavLink>
        <NavLink to="/admin/growth"><TrendingUp /> Growth</NavLink>
        <NavLink to="/admin/profile"><User /> Profile</NavLink>
      </nav>

      <div className="logout" onClick={handleLogout} style={{ cursor: "pointer" }}>
        <LogOut /> Logout
      </div>
    </div>
  );
}

export default Sidebar;