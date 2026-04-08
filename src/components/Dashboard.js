import React from "react";
import Navbar from "./Navbar";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  BarChart, Bar
} from "recharts";
import "../styles/dashboard.css";

const revenueData = [
  { name: "Jan", value: 4000 },
  { name: "Feb", value: 5500 },
  { name: "Mar", value: 4800 },
  { name: "Apr", value: 7000 },
  { name: "May", value: 6500 },
  { name: "Jun", value: 8500 },
  { name: "Jul", value: 9200 },
];

const bookingData = [
  { name: "Mon", value: 40 },
  { name: "Tue", value: 60 },
  { name: "Wed", value: 35 },
  { name: "Thu", value: 70 },
  { name: "Fri", value: 75 },
  { name: "Sat", value: 50 },
  { name: "Sun", value: 30 },
];

function Dashboard() {
  return (
    <div className="main">
      <Navbar />

      <h2>Dashboard Overview</h2>
      <p className="subtitle">Welcome back, Admin. Here's what's happening.</p>

      {/* CARDS */}
      <div className="cards">
        <div className="card">
          <h4>Total Users</h4>
          <h2>2,847</h2>
          <p className="green">+12.5% from last month</p>
        </div>

        <div className="card">
          <h4>Active Bookings</h4>
          <h2>384</h2>
          <p className="green">+8.2% from last week</p>
        </div>

        <div className="card">
          <h4>Revenue</h4>
          <h2>₹48,290</h2>
          <p className="green">+23.1% from last month</p>
        </div>

        <div className="card">
          <h4>Growth Rate</h4>
          <h2>18.2%</h2>
          <p className="green">+2.4% from last quarter</p>
        </div>
      </div>

      {/* CHARTS */}
      <div className="charts">
        <div className="chart-box">
          <h4>Revenue Overview</h4>
          <LineChart width={500} height={250} data={revenueData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <CartesianGrid stroke="#eee" />
            <Line type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={3} />
          </LineChart>
        </div>

        <div className="chart-box">
          <h4>Weekly Bookings</h4>
          <BarChart width={400} height={250} data={bookingData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#16a34a" />
          </BarChart>
        </div>
      </div>

      {/* TABLE */}
      <div className="table-box">
        <h4>Recent Users</h4>

        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Provider</th>
              <th>Status</th>
              <th>Joined</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Sarah Johnson</td>
              <td>Google</td>
              <td className="active">Active</td>
              <td>2 min ago</td>
            </tr>

            <tr>
              <td>Mike Chen</td>
              <td>Email</td>
              <td className="active">Active</td>
              <td>15 min ago</td>
            </tr>

            <tr>
              <td>Emily Davis</td>
              <td>Apple</td>
              <td className="pending">Pending</td>
              <td>1 hr ago</td>
            </tr>

            <tr>
              <td>James Wilson</td>
              <td>Google</td>
              <td className="active">Active</td>
              <td>2 hrs ago</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Dashboard;