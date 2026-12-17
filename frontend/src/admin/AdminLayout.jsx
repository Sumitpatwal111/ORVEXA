import { useContext } from "react";
import { Link, Navigate, NavLink, Outlet, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./admin.css";

const AdminLayout = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  if (!user?.token) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (user.role !== "admin") {
    return (
      <main className="admin-denied">
        <h1>Administrator access required</h1>
        <p>This area is only available to Orvexa administrators.</p>
        <Link className="admin-button" to="/">Return to shop</Link>
      </main>
    );
  }

  return (
    <main className="admin-page">
      <div className="admin-shell">
        <header className="admin-heading">
          <div><span>ORVEXA CONTROL ROOM</span><h1>Store administration</h1></div>
          <Link to="/">View store →</Link>
        </header>
        <div className="admin-layout">
          <nav className="admin-nav" aria-label="Admin navigation">
            <NavLink to="/admin" end>Dashboard</NavLink>
            <NavLink to="/admin/products" end>Products</NavLink>
            <NavLink to="/admin/products/new">Add product</NavLink>
            <NavLink to="/admin/orders">Orders</NavLink>
            <NavLink to="/admin/users">Users</NavLink>
          </nav>
          <div className="admin-content"><Outlet /></div>
        </div>
      </div>
    </main>
  );
};

export default AdminLayout;
