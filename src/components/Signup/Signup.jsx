import React from "react";
import "./Signup.css";

const Signup = () => {
  return (
    <div className="signup-container">

      <form className="signup-form">

        <h2>Create Account</h2>

        <input type="text" placeholder="Full Name" />

        <input type="email" placeholder="Email" />

        <input type="password" placeholder="Password" />

        <input type="password" placeholder="Confirm Password" />

        <button>Signup</button>

      </form>

    </div>
  );
};

export default Signup;