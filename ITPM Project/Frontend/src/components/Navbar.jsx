import { Link, useNavigate } from "react-router-dom";
import React from "react";
import Cookies from "js-cookie";

const Navbar = () => {

  const navigate = useNavigate();
  const token = Cookies.get("token"); // check login

  const handleLogout = () => {
    Cookies.remove("token");
    Cookies.remove("role"); // if you stored role separately
    navigate("/login");
  };

  return (
    <div style={styles.navbar}>
      <div style={styles.logo}>
        <h2>MyApp</h2>
      </div>

      <div style={styles.menu}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/about" style={styles.link}>About Us</Link>
        <Link to="/contact" style={styles.link}>Contact Us</Link>

        {/* If logged in show Logout else Login */}
        {token ? (
          <button onClick={handleLogout} style={styles.button}>
            Logout
          </button>
        ) : (
          <Link to="/login" style={styles.button}>
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 40px",
    backgroundColor: "#222",
    color: "white"
  },
  menu: {
    display: "flex",
    gap: "20px",
    alignItems: "center"
  },
  link: {
    textDecoration: "none",
    color: "white",
    fontSize: "16px"
  },
  button: {
    textDecoration: "none",
    backgroundColor: "#4CAF50",
    color: "white",
    padding: "8px 15px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer"
  }
};

export default Navbar;
