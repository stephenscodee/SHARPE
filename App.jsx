import React, { useState, useEffect } from "react";
import FocusEngine from "./components/FocusEngine";
import Visualizer from "./components/Visualizer";

function App() {
  const [stats, setStats] = useState({
    deepFocusTime: 0,
    distractionTime: 0,
    sessions: 0,
  });

  const handleSessionComplete = (sessionData) => {
    setStats((prev) => ({
      deepFocusTime: prev.deepFocusTime + sessionData.focusTime,
      distractionTime: prev.distractionTime + sessionData.distractionTime,
      sessions: prev.sessions + 1,
    }));
  };

  return (
    <div className="app-container">
      <header style={{ marginBottom: "3rem", textAlign: "center" }}>
        <h1
          style={{
            fontSize: "3rem",
            fontWeight: "800",
            background: "linear-gradient(to right, #6366f1, #a855f7)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          SHARP
        </h1>
        <p style={{ color: "var(--text-secondary)", marginTop: "0.5rem" }}>
          Active Focus Engine
        </p>
      </header>

      <main
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 350px",
          gap: "2rem",
          alignItems: "start",
        }}
      >
        <FocusEngine onComplete={handleSessionComplete} />
        <Visualizer stats={stats} />
      </main>
    </div>
  );
}

export default App;
