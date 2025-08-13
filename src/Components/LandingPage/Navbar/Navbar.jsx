import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import logo from "../../../Asserts/Img/loge.png";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    setIsLoggedIn(!!role);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const goToLoginPage = () => navigate("/login");
  const applyTheCase = () => navigate("/dashboard");
  const goToAboutUsPage = () => navigate("/aboutus");
  const goToBlogPage = () => navigate("/blog");

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:3000/api/v1/auth/logout", {
        method: "POST",
        credentials: "include",
      });

      localStorage.removeItem("role");
      setIsLoggedIn(false);
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <nav className="navbardiv">
      {/* Logo */}
      <div className="logo">
        <img src={logo} alt="Logo" />
      </div>

      {/* Navigation Links */}
      <ul className={`uflex ${menuOpen ? "open" : ""}`}>
        <li><a href="/">Home</a></li>
        <li onClick={goToAboutUsPage}>About Us</li>
        <li onClick={goToBlogPage}>Blog</li>
        <li><a href="/">Practice Area</a></li>
        <li onClick={applyTheCase}>Find Mechanic</li>
      </ul>

      {/* Sign In/Out Button */}
      <div className="signinbtn">
        {isLoggedIn ? (
          <button onClick={handleLogout}>Logout</button>
        ) : (
          <button onClick={goToLoginPage}>Sign in</button>
        )}
      </div>

      {/* Mobile Toggle */}
      <button className="menu-btn" onClick={toggleMenu}>
        <Icon
          icon={menuOpen ? "basil:cross-outline" : "gg:menu-right"}
          width="30"
          height="30"
        />
      </button>

      {/* Mobile Menu Overlay */}
      {menuOpen && <div className="overlay" onClick={toggleMenu}></div>}
    </nav>
  );
}
