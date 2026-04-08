import React, { useEffect, useState } from "react";
import "../styles/userbookings.css";

function UserBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(data);
  }, []);

  return (
    <div className="booking-page">

      <h2>Booking History</h2>
      <p className="subtitle">All your booked services</p>

      {bookings.length === 0 ? (
        <p>No bookings yet</p>
      ) : (
        bookings.map((b, index) => (
          <div key={index} className="booking-card">

            {/* LEFT */}
            <div className="left">
              <h3>{b.name}</h3>

              <p>📅 {b.date}</p>
              <p>📍 {b.location}</p>

              <small>Booked on {new Date().toLocaleDateString()}</small>
            </div>

            {/* RIGHT */}
            <div className="right">
              <p>⏰ {b.time}</p>
              <p>💳 {b.paymentMethod}</p>

              <h4>₹ {b.price}</h4>
            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default UserBookings;