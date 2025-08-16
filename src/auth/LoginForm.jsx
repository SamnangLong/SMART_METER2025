import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// import { SignUp } from "../auth";

function LoginForm() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      signIn({ email, password });
      nav("/dashboard");
    } catch (ex) {
      setErr(ex.message);
    }
  }

  return (
    <form
      className="card"
      onSubmit={submit}
      style={{ maxWidth: 420, margin: "40px auto" }}
    >
      <h3 style={{ margin: 0 }}>Login</h3>
      <label>Email</label>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        type="email"
        required
      />
      <label>Password</label>
      <input
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        type="password"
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
        Login
      </button>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Link to="#">Forgot Password?</Link>
        <Link to="/signup">Sign Up</Link>
      </div>
    </form>
  );
}

export default LoginForm;
