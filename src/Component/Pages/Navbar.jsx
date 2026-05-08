import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>

      <div className="social-icons">
        <a href="https://facebook.com" target="_blank">
          <FaFacebook />
        </a>
        <a href="https://instagram.com" target="_blank">
          <FaInstagram />
        </a>
        <a href="https://twitter.com" target="_blank">
          <FaTwitter />
        </a>
        <a href="https://linkedin.com" target="_blank">
          <FaLinkedin />
        </a>
      </div>

      <div className="nav-right">
        <button>USD</button>
        <button>Cart </button>
      </div>
    </nav>
  );
};

export default Navbar;
