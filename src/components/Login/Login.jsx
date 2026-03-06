import React, { useState } from "react";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState({});
  const handleLogin = (e) => {
    e.preventDefault()
    setUser({
      email, password
    })

   let emaildb=localStorage.getItem("email");
   let passworddb=localStorage.getItem("password");
   if (user.email==emaildb && user.password==passworddb) {
    alert("you are great")
   }else{
    alert("fool")
   }
  }
  return (
    <div className="login-container">

      <form className="login-form" onSubmit={handleLogin} >

        <h2>Login</h2>

        <input type="email" placeholder="Enter Email" onInput={(e) => setEmail(e.target.value)} />

        <input type="password" placeholder="Enter Password" onInput={(e) => setPassword(e.target.value)} />

        <button type="submit">Login</button>

      </form>

    </div>
  );
};

export default Login;