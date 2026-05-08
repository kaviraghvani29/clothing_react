// import React from "react";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import React, { useState } from "react";

const Navbar2 = () => {
  const [men, setMen] = useState(false);
  const [women, setWomen] = useState(false);
  const [shortcut, setShortcut] = useState(false);
  const [pages, setPages] = useState(false);
  const [about, setAbout] = useState(false);

  return (
    <div className="navbar2">
      {/* LEFT LOGO */}
      <div className="nav-logo">
        <h2>CLOTHING</h2>
      </div>

      {/* CENTER MENU */}
      <div className="nav-menu">
        <Link to="/">HOME</Link>
        <Link to="/man">MAN</Link>

        {/* <Link to="/women">WOMEN</Link> */}
        <div className="nav-menu">
          <span onClick={() => setWomen(!women)}>WOMEN</span>

          {women && (
            <div className="mega-menu">
              <div>
                <h4>SHAREES</h4>
                <p>Sharee 01</p>
                <p>Sharee 02</p>
                <p>Sharee 03</p>
                <p>Sharee 04</p>
                <p>Sharee 05</p>
              </div>

              <div>
                <h4>LAHENGA</h4>
                <p>Lahenga 01</p>
                <p>Lahenga 02</p>
                <p>Lahenga 03</p>
                <p>Lahenga 04</p>
                <p>Lahenga 05</p>
              </div>

              <div>
                <h4>SANDELS</h4>
                <p>Sandel 01</p>
                <p>Sandel 02</p>
                <p>Sandel 03</p>
                <p>Sandel 04</p>
                <p>Sandel 05</p>
              </div>
            </div>
          )}
        </div>

        <Link to="/shortcut">SHORTCUT</Link>
        <Link to="/pages">PAGES</Link>
        <Link to="/about">ABOUT</Link>
      </div>

      {/* RIGHT SEARCH */}
      <div className="nav-search">
        <input type="text" placeholder="Search anything" />
        <FaSearch />
      </div>
    </div>
  );
};

export default Navbar2;
