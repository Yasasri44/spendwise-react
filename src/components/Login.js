import React, { useState } from "react";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function login() {

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const found = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) {
      alert("User not found. Please register first 🚀");

      // 🔥 AUTO REDIRECT TO REGISTER
      window.location.href = "/register";
      return;
    }

    // ✅ save login state
    localStorage.setItem("user", JSON.stringify(found));
    localStorage.setItem("loggedIn", "true");

    alert("Login successful ✅");

    window.location.href = "/";
  }

  return (
    <div style={box}>

      <h2>Login</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={input}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={input}
      />

      <button onClick={login} style={btn}>
        Login
      </button>

      {/* 🔥 REGISTER LINK */}
      <p style={linkText}>
        New user?{" "}
        <span style={link} onClick={() => window.location.href = "/register"}>
          Register here
        </span>
      </p>

    </div>
  );
}

export default Login;


// ================= STYLES =================

const box = {
  display: "flex",
  flexDirection: "column",
  width: "320px",
  margin: "100px auto",
  gap: "12px",
  padding: "20px",
  borderRadius: "12px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  background: "white"
};

const input = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc"
};

const btn = {
  padding: "10px",
  background: "linear-gradient(135deg,#4f46e5,#9333ea)",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "600"
};

const linkText = {
  textAlign: "center",
  fontSize: "14px"
};

const link = {
  color: "#4f46e5",
  cursor: "pointer",
  fontWeight: "600"
};