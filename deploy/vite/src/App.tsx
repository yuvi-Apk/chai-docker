import { useEffect, useState } from "react";


function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:4000/api/message")
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message);
      })
      .catch((err) => {
        console.error(err);
        setMessage("❌ Failed to connect to backend");
      });
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        fontFamily: "Arial, sans-serif",
        background: "#f8fafc",
      }}
    >
      <h1>⚡ Vite + React + Express Test</h1>

      <h2>{message}</h2>

      <button
        onClick={() => {
          fetch("http://localhost:4000/api/message")
            .then((res) => res.json())
            .then((data) => setMessage(data.message))
            .catch(() => setMessage("❌ Failed to connect"));
        }}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Refresh Message
      </button>
    </div>
  );
}

export default App;