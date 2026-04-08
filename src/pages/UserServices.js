import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/userservices.css";

function UserServices() {
  const navigate = useNavigate();

  const userEmail = localStorage.getItem("email") || "user@gmail.com";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [selectedService, setSelectedService] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");

  const [formData, setFormData] = useState({
    phone: "",
    date: "",
    time: "",
    location: "",
    notes: "",
  });

  const servicesData = [
    { id: 1, name: "Home Cleaning", category: "Cleaning", price: 800, time: "2-3 hrs", rating: 4.8 },
    { id: 2, name: "Plumbing Repair", category: "Repair", price: 1200, time: "1-2 hrs", rating: 4.7 },
    { id: 3, name: "Electrical Work", category: "Repair", price: 1000, time: "1-3 hrs", rating: 4.9 },
    { id: 4, name: "AC Servicing", category: "Maintenance", price: 950, time: "1 hr", rating: 4.6 },
  ];

  const filtered = servicesData.filter((s) =>
    (category === "All" || s.category === category) &&
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  // 🟢 OPEN BOOK FORM
  const handleBook = (service) => {
    setSelectedService(service);
  };

  // 🟢 CONTINUE TO PAYMENT
  const handleContinue = () => {
    if (!formData.phone || !formData.date || !formData.time || !formData.location) {
      alert("Please fill all required fields ❗");
      return;
    }
    setShowPayment(true);
  };

  // 🟢 CONFIRM BOOKING
  const confirmBooking = () => {
    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.push({
      ...selectedService,
      ...formData,
      paymentMethod,
      user: userEmail,
    });

    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("Booking Successful ✅");

    setSelectedService(null);
    setShowPayment(false);
    navigate("/user/bookings");
  };

  return (
    <div className="services-page">

      <h2>Our Services</h2>

      <input
        className="search"
        placeholder="Search services..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* CATEGORY */}
      <div className="categories">
        {["All", "Cleaning", "Repair", "Maintenance"].map((c) => (
          <button key={c} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>

      {/* CARDS */}
      <div className="services-grid">
        {filtered.map((s) => (
          <div key={s.id} className="service-card">
            <h3>{s.name}</h3>
            <p>₹ {s.price}</p>
            <button onClick={() => handleBook(s)}>Book Now</button>
          </div>
        ))}
      </div>

      {/* 🟡 BOOK FORM MODAL */}
      {selectedService && !showPayment && (
        <div className="modal-overlay">
          <div className="modal">

            <h3>Book {selectedService.name}</h3>

            <input
              placeholder="Phone Number"
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />

            <div className="row">
              <input type="date" onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
              <input type="time" onChange={(e) => setFormData({ ...formData, time: e.target.value })} />
            </div>

            <input
              placeholder="Location"
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />

            <textarea
              placeholder="Instructions"
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />

            <button className="confirm-btn" onClick={handleContinue}>
              Continue to Payment
            </button>

            <span className="close" onClick={() => setSelectedService(null)}>✖</span>

          </div>
        </div>
      )}

      {/* 🟢 PAYMENT MODAL */}
      {showPayment && (
        <div className="modal-overlay">
          <div className="modal">

            <h3>Payment Method</h3>

            <div className="payment-option" onClick={() => setPaymentMethod("card")}>
              <input type="radio" checked={paymentMethod === "card"} readOnly />
              Credit / Debit Card
            </div>

            <div className="payment-option" onClick={() => setPaymentMethod("cash")}>
              <input type="radio" checked={paymentMethod === "cash"} readOnly />
              Cash on Service
            </div>

            <div className="payment-option" onClick={() => setPaymentMethod("upi")}>
              <input type="radio" checked={paymentMethod === "upi"} readOnly />
              UPI / Wallet
            </div>

            {/* 💳 CARD FORM */}
            {paymentMethod === "card" && (
              <div>
                <input placeholder="Card Number" />
                <input placeholder="Name on Card" />
                <div className="row">
                  <input placeholder="MM/YY" />
                  <input placeholder="CVV" />
                </div>
              </div>
            )}

            {/* 📱 UPI QR */}
            {paymentMethod === "upi" && (
              <div style={{ textAlign: "center" }}>
                <p>Scan QR to Pay</p>
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=test@upi"
                  alt="QR"
                />
              </div>
            )}

            <button className="confirm-btn" onClick={confirmBooking}>
              Confirm Booking
            </button>

            <button onClick={() => setShowPayment(false)}>⬅ Back</button>

          </div>
        </div>
      )}

    </div>
  );
}

export default UserServices;