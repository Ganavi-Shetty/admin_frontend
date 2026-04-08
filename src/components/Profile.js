import React, { useState } from "react";
import Navbar from "./Navbar";
import "../styles/profile.css";

function Profile() {
  const [user, setUser] = useState({
    firstName: "Admin",
    lastName: "User",
    email: "admin@company.com",
    phone: "+1 234 567 890",
    location: "San Francisco, CA",
    joined: "December 2025",
  });

  const [password, setPassword] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // SAVE PROFILE
  const handleSave = () => {
    alert("Profile updated successfully!");
  };

  // UPDATE PASSWORD
  const handlePassword = () => {
    if (password.newPass !== password.confirm) {
      alert("Passwords do not match!");
      return;
    }
    alert("Password updated!");
  };

  return (
    <div className="main">
      <Navbar />

      <p className="subtitle">Manage your account settings</p>

      {/* PROFILE HEADER */}
      <div className="profile-header">
        <div className="avatar">A</div>
        <div>
          <h3>Admin User</h3>
          <p>Super Admin</p>
        </div>
      </div>

      {/* PERSONAL INFO */}
      <div className="card">
        <h3>Personal Information</h3>

        <div className="grid">
          <input
            name="firstName"
            value={user.firstName}
            onChange={handleChange}
            placeholder="First Name"
          />

          <input
            name="lastName"
            value={user.lastName}
            onChange={handleChange}
            placeholder="Last Name"
          />

          <input
            name="email"
            value={user.email}
            onChange={handleChange}
            placeholder="Email"
          />

          <input
            name="phone"
            value={user.phone}
            onChange={handleChange}
            placeholder="Phone"
          />

          <input
            name="location"
            value={user.location}
            onChange={handleChange}
            placeholder="Location"
          />

          <input
            value={user.joined}
            disabled
          />
        </div>

        <button className="save-btn" onClick={handleSave}>
          Save Changes
        </button>
      </div>

      {/* SECURITY */}
      <div className="card">
        <h3>Security</h3>

        <input
          type="password"
          placeholder="Current Password"
          onChange={(e) =>
            setPassword({ ...password, current: e.target.value })
          }
        />

        <div className="grid">
          <input
            type="password"
            placeholder="New Password"
            onChange={(e) =>
              setPassword({ ...password, newPass: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Confirm Password"
            onChange={(e) =>
              setPassword({ ...password, confirm: e.target.value })
            }
          />
        </div>

        <button className="update-btn" onClick={handlePassword}>
          Update Password
        </button>
      </div>
    </div>
  );
}

export default Profile;