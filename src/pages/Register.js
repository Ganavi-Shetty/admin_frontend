import React, { useState } from "react";
import "./Login.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");

  // ✅ SIMPLE REGISTER FUNCTION
  const registerUser = async () => {
    try {
      const res = await axios.post("http://localhost:8080/api/auth/register", {
        name,
        email,
        phone,
        password,
        role,
      });

      if (res.status === 200){
        alert("Registered Successfully");
        navigate("/");
      } else {
        alert("Something went wrong");
      }
    } catch (error) {
      alert("Registration Failed");
    }
  };

  return (
    <div className="login-container">

      {/* LEFT SIDE */}
      <div className="login-left">
        <img src="/log.png" alt="logo" className="logo-img" />
        <h2>Create Your Account</h2>
        <p>Join ServiceHub and start booking services easily.</p>
      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">
        <div className="login-box">
          <h2>Create Account</h2>

          <input
            type="text"
            placeholder="Name"
            className="input-field"
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            className="input-field"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Phone Number"
            className="input-field"
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="input-field"
            onChange={(e) => setPassword(e.target.value)}
          />

          <select
            className="input-field"
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="USER">User</option>
            <option value="PROVIDER">Provider</option>
            <option value="ADMIN">Admin</option>
          </select>

          <button className="login-btn" onClick={registerUser}>
            Register
          </button>

          <p>
            Already have an account?{" "}
            <span onClick={() => navigate("/")}>Login</span>
          </p>
        </div>
      </div>

    </div>
  );
}

export default Register;