import React, { useState } from "react";
import Navbar from "./Navbar";
import "../styles/services.css";

function Services() {
  const [services, setServices] = useState([
    {
      id: 1,
      category: "Cleaning",
      name: "Home Cleaning",
      desc: "Complete home cleaning service",
      price: 499,
      time: "2 hrs",
      status: "Active",
    },
    {
      id: 2,
      category: "Plumbing",
      name: "Plumbing Repair",
      desc: "Fix leaks, pipes, and installations",
      price: 799,
      time: "1.5 hrs",
      status: "Active",
    },
    {
      id: 3,
      category: "Electrical",
      name: "Electrical Wiring",
      desc: "Wiring, repairs, and installations",
      price: 999,
      time: "3 hrs",
      status: "Active",
    },
    {
      id: 4,
      category: "HVAC",
      name: "AC Servicing",
      desc: "AC maintenance and repair",
      price: 599,
      time: "1 hr",
      status: "Inactive",
    },
  ]);

  // ❌ DELETE
  const handleDelete = (id) => {
    setServices(services.filter((s) => s.id !== id));
  };

  // ✏️ EDIT
  const handleEdit = (service) => {
    const newName = prompt("Edit Service Name:", service.name);
    if (!newName) return;

    setServices(
      services.map((s) =>
        s.id === service.id ? { ...s, name: newName } : s
      )
    );
  };

  // ➕ ADD SERVICE
  const handleAdd = () => {
    const name = prompt("Service Name:");
    if (!name) return;

    const newService = {
      id: Date.now(),
      category: "New",
      name,
      desc: "New service description",
      price: 100,
      time: "1 hr",
      status: "Active",
    };

    setServices([...services, newService]);
  };

  return (
    <div className="main">
      <Navbar />

      <div className="services-header">
        <div>
          <h2>Services</h2>
          <p>Manage your service offerings</p>
        </div>

        <button className="add-btn" onClick={handleAdd}>
          + Add Service
        </button>
      </div>

      {/* CARDS */}
      <div className="services-grid">
        {services.map((s) => (
          <div className="service-card" key={s.id}>

            <div className="top">
              <span className="category">{s.category}</span>
              <span className={`status ${s.status.toLowerCase()}`}>
                {s.status}
              </span>
            </div>

            <h3>{s.name}</h3>
            <p className="desc">{s.desc}</p>

            <div className="price">
              <strong>₹{s.price}</strong> • {s.time}
            </div>

            <div className="actions">
              <button
                className="edit-btn"
                onClick={() => handleEdit(s)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(s.id)}
              >
                Delete
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;