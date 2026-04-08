import React from "react";
import Navbar from "./Navbar";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell
} from "recharts";
import "../styles/growth.css";

const growthData = [
  { name: "Aug", users: 1000, revenue: 20000 },
  { name: "Sep", users: 1200, revenue: 25000 },
  { name: "Oct", users: 1500, revenue: 30000 },
  { name: "Nov", users: 1700, revenue: 35000 },
  { name: "Dec", users: 2000, revenue: 40000 },
  { name: "Jan", users: 2200, revenue: 45000 },
  { name: "Feb", users: 2500, revenue: 50000 },
  { name: "Mar", users: 2800, revenue: 55000 },
];

const pieData = [
  { name: "Cleaning", value: 35 },
  { name: "Plumbing", value: 22 },
  { name: "Electrical", value: 18 },
  { name: "HVAC", value: 12 },
  { name: "Other", value: 13 },
];

const colors = ["#22c55e", "#3b82f6", "#f97316", "#ef4444", "#6b7280"];

function Growth() {
  return (
    <div className="main">
      <Navbar />

      <h2>Company Growth</h2>
      <p className="subtitle">Track performance metrics and growth trends</p>

      {/* CARDS */}
      <div className="cards">
        <div className="card">
          <h4>Monthly Revenue</h4>
          <h2>$48,290</h2>
          <p className="green">+23.1%</p>
        </div>

        <div className="card">
          <h4>New Users</h4>
          <h2>342</h2>
          <p className="green">+18.5%</p>
        </div>

        <div className="card">
          <h4>Avg Rating</h4>
          <h2>4.8</h2>
          <p className="green">+0.3 pts</p>
        </div>

        <div className="card">
          <h4>Retention</h4>
          <h2>87%</h2>
          <p className="green">+5.2%</p>
        </div>
      </div>

      {/* LINE CHART */}
      <div className="chart-box">
        <h4>User & Revenue Growth</h4>

        <LineChart width={900} height={300} data={growthData}>
          <CartesianGrid stroke="#eee" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="users" stroke="#3b82f6" />
          <Line type="monotone" dataKey="revenue" stroke="#22c55e" />
        </LineChart>
      </div>

      {/* BOTTOM CHARTS */}
      <div className="bottom-charts">

        {/* PIE */}
        <div className="chart-box">
          <h4>Service Breakdown</h4>

          <PieChart width={300} height={300}>
            <Pie
              data={pieData}
              innerRadius={60}
              outerRadius={100}
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={index} fill={colors[index]} />
              ))}
            </Pie>
          </PieChart>
        </div>

        {/* CUSTOMER LINE */}
        <div className="chart-box">
          <h4>Customer Satisfaction</h4>

          <LineChart width={400} height={250} data={growthData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="users" stroke="#f97316" />
          </LineChart>
        </div>

      </div>
    </div>
  );
}

export default Growth;