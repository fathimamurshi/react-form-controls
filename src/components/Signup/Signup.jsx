import React, { use, useState } from "react";
import "./Signup.css";

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState({});
  const handlesignup=(e)=>{
    e.preventDefault();
    setUser({
      fullName,email,password
    })
   localStorage.setItem("full name",user.fullName)
   localStorage.setItem("email",user.email)
   localStorage.setItem("password",user.password)
   
  }
 
 
  

  return (
    <div className="signup-container">

      <form className="signup-form" onSubmit={handlesignup}>

        <h2>Create Account</h2>

        <input type="text" placeholder="Full Name" onInput={(e) => setFullName(e.target.value)} />

        <input type="email" placeholder="Email" onInput={(e) => setEmail(e.target.value)} />

        <input type="password" placeholder="Password" onInput={(e) => setPassword(e.target.value)} />



        <button type="submit">Signup</button>

      </form>

    </div>
  );
};

export default Signup;