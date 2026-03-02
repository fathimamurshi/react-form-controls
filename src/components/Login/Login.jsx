import React from "react";
import "./Login.css";

const Login = () => {
  return (
    <div className="login-container">

      <form className="login-form">

        <h2>Login</h2>

        <input type="email" placeholder="Enter Email" />

        <input type="password" placeholder="Enter Password" />

        <button>Login</button>

      </form>

    </div>
  );
};

export default Login;