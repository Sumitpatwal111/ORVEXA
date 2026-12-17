import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { AuthContext } from "../context/AuthContext";
import "../styles/navbar.css";
const Navbar = () => {
  const {user , logout} = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((total, item) => total + (Number(item.quantity || item.Quantity) || 1), 0);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  } 


  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">
          Orvexa
        </Link>
        <ul className="navbar-links">
          <li>
            <Link to="/shop">Shop</Link>
          </li>
          <li>
            <Link to="/cart">Cart({cartCount})</Link>
          </li>
          {user ? (
            <>
              <li>
                <Link to="/profile">Hi, {user.name}</Link>
              </li>
              {user.role === "admin" && (
                <li>
                  <Link to="/admin">Admin</Link>
                </li>
              )}
              <li>
                <button onClick={handleLogout} className="btn-logout">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <li>
              <Link to="/login">Login</Link>
            </li>
          )}
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
