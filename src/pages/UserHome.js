import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/userhome.css";

function UserHome() {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem("email") || "user@gmail.com";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="user-home">

      {/* NAVBAR */}
      <div className="user-navbar">
        <h2 className="logo">Servi<span>Book</span></h2>

        <div className="nav-links">
          <span onClick={() => navigate("/user")}>Home</span>
          <span onClick={() => navigate("/user/services")}>Services</span>
          <span onClick={() => navigate("/user/bookings")}>Booking History</span>
        </div>

        <div className="user-info">
          <span>{userEmail}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {/* HERO */}
      <div className="hero">
        <h1>
          Welcome back, <span>{userEmail}</span>!
        </h1>

        <p>Your time is valuable — let us handle the rest.</p>

        <button
          className="browse-btn"
          onClick={() => navigate("/user/services")}
        >
          Browse Services →
        </button>
      </div>

      {/* FEATURES */}
      <div className="features">
        <h2>Why Choose ServiBook?</h2>

        <div className="feature-box">
          <div className="card">
            <h4>Trusted Professionals</h4>
            <p>Every provider is verified and reviewed.</p>
          </div>

          <div className="card">
            <h4>Flexible Scheduling</h4>
            <p>Book anytime — 7 days a week.</p>
          </div>

          <div className="card">
            <h4>5-Star Experience</h4>
            <p>Top rated by thousands of customers.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserHome;