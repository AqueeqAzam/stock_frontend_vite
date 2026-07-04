import { Link } from "react-router-dom";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import "./navbar.css";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, logoutUser } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleProtectedRoute = (e) => {
    if (!isAuthenticated) {
      e.preventDefault();
      toast.error("Please log in to access the Dashboard");
      navigate("/login");
    }
    setIsOpen(false);
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      navigate("/login");
    } catch {
      toast.error("Logout failed");
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-title">
          <Link to="/">Alpha Quant</Link>
        </h1>
        <div className={`navbar-links ${isMenuOpen ? "active" : ""}`}>
          <Link
            to="/home"
            className="navbar-link"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/trends"
            className="navbar-link"
            onClick={() => setIsMenuOpen(false)}
          >
            Trends
          </Link>

           <Link
            to="/news"
            className="navbar-link"
            onClick={() => setIsMenuOpen(false)}
          >
            News
          </Link>

           <Link
            to="/analysis"
            className="navbar-link"
            onClick={() => setIsMenuOpen(false)}
          >
            Analysis
          </Link>

          <Link
            to="/explore"
            className="navbar-link"
            onClick={() => setIsMenuOpen(false)}
          >
            Explore
          </Link>

          <Link
            to="/about"
            className="navbar-link"
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>
          <Link
            to="/contact"
            className="navbar-link"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </Link>
          <Link to="/dashboard" 
          className="navbar-link"
          onClick={handleProtectedRoute}>
            Dashboard
          </Link>
        </div>
        <button
          className="hamburger"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className="hamburger-icon"></span>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
