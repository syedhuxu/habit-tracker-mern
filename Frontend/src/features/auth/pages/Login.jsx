/* eslint-disable no-unused-vars */
import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import "../style/form.scss";
//Components Layer – Login aur Register forms se user input lena.
const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { user, handleLogin, loading } = useAuth();

  if (loading) {
    return <h1>Loading...</h1>;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    await handleLogin(email, password);
    navigate("/");
    setEmail("");
    setPassword("");
  };

  return (
    <main>
      <div className="from-container">
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
          />
          <button>Login</button>
          <p>
            Don't have an account? <Link to="/register">Register</Link>
          </p>
        </form>
      </div>
    </main>
  );
};

export default Login;
