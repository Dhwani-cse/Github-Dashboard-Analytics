import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./Dashboard";
import CompareUsers from "./CompareUsers";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0d1117",
        color: "#c9d1d9",
        fontFamily: "Arial"
      }}
    >
      {/* NAVBAR */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          padding: "15px",
          borderBottom: "1px solid #30363d"
        }}
      >
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          🏠 Home
        </Link>

        <Link to="/compare" style={{ color: "white", textDecoration: "none" }}>
          👥 Compare
        </Link>
      </div>

      {/* HEADER */}
      <div style={{ textAlign: "center", padding: "20px" }}>
        <h1>🚀 GitHub Dashboard</h1>
        <p style={{ color: "#8b949e" }}>
          Analyze GitHub profiles with insights
        </p>
      </div>

      {/* ROUTES */}
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/compare" element={<CompareUsers />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;