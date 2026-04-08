import React, { useState } from "react";
import "./Login.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", {
        email,
        password
        // ❌ REMOVE role from request
      });

      const user = res.data;

      console.log("USER DATA:", user); // ✅ DEBUG

      if (!user) {
        alert("Invalid login");
        return;
      }

      // ✅ Save user
      localStorage.setItem("user", JSON.stringify(user));

      // ✅ Convert role to uppercase (IMPORTANT FIX)
      const userRole = user.role?.toUpperCase();

      // ✅ REDIRECT BASED ON ROLE
      if (userRole === "ADMIN") {
        navigate("/admin");
      } else if (userRole === "PROVIDER") {
        navigate("/provider");
      } else {
        navigate("/home");
      }

    } catch (err) {
      console.log(err);
      alert("Login failed");
    }
  };

  return (
    <div className="login-container">

      {/* LEFT SIDE */}
      <div className="login-left">
        <img src="/log.png" alt="logo" className="logo-img" />
        <h2>Welcome to ServiceHub</h2>
        <p>
          Connect with verified professionals for all your service needs.
          Fast, reliable, and affordable.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">

        <div className="login-box">

          <h2>Welcome Back</h2>
          <p>Log in to your ServiceHub account</p>

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Enter Email"
            className="input-field"
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Enter Password"
            className="input-field"
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* OPTIONAL ROLE (UI ONLY, NOT USED IN API) */}
          <select
            className="input-field"
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="USER">User</option>
            <option value="PROVIDER">Provider</option>
            <option value="ADMIN">Admin</option>
          </select>

          {/* BUTTON */}
          <button className="login-btn" onClick={handleLogin}>
            Log In
          </button>

          <p className="signup">
            Don’t have an account?{" "}
            <span onClick={() => navigate("/register")}>
              Sign Up
            </span>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;