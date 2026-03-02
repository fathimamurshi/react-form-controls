import React from 'react'
import './navbar.css'

const Navbar = () => {
  return (
    <>
    <nav className='navbar'>
    <h2 className="logo">MyStore</h2>
    <ul className="nav-links">
      <li><a href="#">Home</a></li>
      <li><a href="#">Products</a></li>
      <li><a href="#">About</a></li>
      <li><a href="#">Contact</a></li>
    </ul>
    <div className="auth-buttons">
        <button className="login-btn">Login</button>
        <button className="signup-btn">Signup</button>

        {/* Show only when user logged in */}
        <button className="logout-btn">Logout</button>
      </div>
  </nav>
    </>
  )
}

export default Navbar