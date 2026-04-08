import React, { useState } from "react";
import Navbar from "./Navbar";
import "../styles/bookings.css";

function Bookings() {
  const [filter, setFilter] = useState("All");

  const bookingsData = [
    {
      id: 1,
      name: "Sarah Johnson",
      service: "Home Cleaning",
      provider: "CleanPro Team",
      date: "Apr 8, 2026",
      time: "10:00 AM",
      address: "123 Main St",
      price: "80",
      status: "Confirmed",
    },
    {
      id: 2,
      name: "Mike Chen",
      service: "Plumbing Repair",
      provider: "FixIt Plumbing",
      date: "Apr 8, 2026",
      time: "2:00 PM",
      address: "456 Oak Ave",
      price: "120",
      status: "In Progress",
    },
    {
      id: 3,
      name: "Emily Davis",
      service: "Electrical Wiring",
      provider: "Spark Electric",
      date: "Apr 9, 2026",
      time: "9:00 AM",
      address: "789 Pine Rd",
      price: "150",
      status: "Pending",
    },
    {
      id: 4,
      name: "James Wilson",
      service: "AC Servicing",
      provider: "CoolAir Co",
      date: "Apr 9, 2026",
      time: "11:30 AM",
      address: "321 Elm St",
      price: "95",
      status: "Confirmed",
    },
    {
      id: 5,
      name: "Anna Smith",
      service: "Painting",
      provider: "ColorWorks",
      date: "Apr 10, 2026",
      time: "8:00 AM",
      address: "654 Birch Ln",
      price: "200",
      status: "Completed",
    },
  ];

  // 🔍 FILTER
  const filteredBookings =
    filter === "All"
      ? bookingsData
      : bookingsData.filter((b) => b.status === filter);

  return (
    <div className="main">
      <Navbar />

      <h2>Bookings</h2>
      <p className="subtitle">Track and manage all service bookings</p>

      {/* FILTER BUTTONS */}
      <div className="filters">
        {["All", "Pending", "Confirmed", "Completed"].map((f) => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* BOOKINGS LIST */}
      <div className="booking-list">
        {filteredBookings.map((b) => (
          <div className="booking-card" key={b.id}>

            {/* LEFT */}
            <div className="left">
              <div className="avatar">{b.name.charAt(0)}</div>

              <div>
                <h4>{b.name}</h4>
                <p className="service">{b.service}</p>
                <p className="provider">Provider: {b.provider}</p>

                <div className="details">
                  <span>📅 {b.date}</span>
                  <span>⏰ {b.time}</span>
                  <span>📍 {b.address}</span>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="right">
              <span className={`status ${b.status.toLowerCase().replace(" ", "-")}`}>
                {b.status}
              </span>

              <h3>{b.price}</h3>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Bookings;