import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import axios from "axios";
import "../styles/users.css";

function Users() {
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState([]);

  // ✅ FETCH USERS + PROVIDERS
  useEffect(() => {
    // Users
    axios.get("http://localhost:8080/api/admin/users")
      .then(res => {
        const userData = res.data.map(u => ({
          id: u.id,
          name: u.name,
          email: u.email,
          phone: "-",
          provider: "Email",
          role: u.role,
          status: "Active",
          joined: "Now"
        }));
        setUsers(userData);
      })
      .catch(err => console.log(err));

    // Providers
    axios.get("http://localhost:8080/api/admin/providers")
      .then(res => {
        const providerData = res.data.map(p => ({
          id: p.id,
          name: p.name,
          email: p.email,
          phone: "-",
          provider: p.service || "Service",
          role: "Provider",
          status: "Active",
          joined: "Now"
        }));

        // 🔥 MERGE USERS + PROVIDERS
        setUsers(prev => [...prev, ...providerData]);
      })
      .catch(err => console.log(err));
  }, []);

  // 🔍 SEARCH
  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  // ❌ DELETE (UI only)
  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  // ✏️ EDIT
  const handleEdit = (user) => {
    const newName = prompt("Edit Name:", user.name);
    if (!newName) return;

    setUsers(
      users.map((u) =>
        u.id === user.id ? { ...u, name: newName } : u
      )
    );
  };

  return (
    <div className="main">
      <Navbar />

      <div className="users-header">
        <div>
          <h2>Users Management</h2>
          <p>Manage registered users and providers</p>
        </div>

        <button className="export-btn">Export Users</button>
      </div>

      {/* SEARCH */}
      <div className="users-controls">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="filter-btn">Filter</button>
      </div>

      {/* TABLE */}
      <div className="table-box">
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Contact</th>
              <th>Provider</th>
              <th>Role</th>
              <th>Status</th>
              <th>Last Login</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td>
                  <div className="user-info">
                    <div className="avatar">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <strong>{user.name}</strong>
                      <p className="sub">{user.email}</p>
                    </div>
                  </div>
                </td>

                <td>
                  <p>{user.email}</p>
                  <p className="sub">{user.phone}</p>
                </td>

                <td>{user.provider}</td>
                <td>{user.role}</td>

                <td>
                  <span className={`status ${user.status.toLowerCase()}`}>
                    {user.status}
                  </span>
                </td>

                <td>{user.joined}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(user)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Users;