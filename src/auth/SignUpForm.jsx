import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// import { signUp } from "../auth";

function SignUpForm() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [serial, setSerial] = useState("");
  const [err, setErr] = useState("");

  function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      signUp({ email, username, password, serial });
      nav("/dashboard");
    } catch (ex) {
      setErr(ex.message);
    }
  }

  return (
    <form
      className="card"
      onSubmit={submit}
      style={{ maxWidth: 480, margin: "40px auto" }}
    >
      <h3 style={{ margin: 0 }}>Sign Up</h3>
      <label>Email</label>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        type="email"
        required
      />
      <label>Username</label>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <label>Password</label>
      <input
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        type="password"
        required
      />
      <label>Serial Number</label>
      <input
        value={serial}
        onChange={(e) => setSerial(e.target.value)}
        required
      />
      {err && (
        <div
          className="pill"
          style={{ background: "#fee2e2", color: "#991b1b" }}
        >
          {err}
        </div>
      )}
      <button className="btn primary" type="submit">
        Create Account
      </button>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Link to="/login">Have an account?</Link>
        <Link to="/login">Login</Link>
      </div>
    </form>
  );
}

export default SignUpForm;
