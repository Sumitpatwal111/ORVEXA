import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { formatCurrency } from "../utils/currency";
import { asList, request } from "./api";

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([
      request("/api/analytics", user.token),
      request("/api/orders", user.token),
    ]).then(([analytics, orderList]) => {
      if (!active) return;
      setStats(analytics);
      setOrders(asList(orderList, "orders"));
    }).catch((loadError) => {
      if (active) setError(loadError.message || "Unable to load dashboard.");
    });
    return () => { active = false; };
  }, [user.token]);

  return (
    <section>
      <div className="admin-title"><span>STORE OVERVIEW</span><h2>Dashboard</h2></div>
      {error && <p className="admin-error" role="alert">{error}</p>}
      <div className="admin-stats">
        <article><span>Total orders</span><strong>{stats?.totalOrders ?? "—"}</strong></article>
        <article><span>Products</span><strong>{stats?.totalProducts ?? "—"}</strong></article>
        <article><span>Customers</span><strong>{stats?.totalUsers ?? "—"}</strong></article>
        <article><span>Revenue</span><strong>{stats ? formatCurrency(stats.revenue) : "—"}</strong></article>
      </div>
      <section className="admin-card">
        <div className="admin-card-heading"><h3>Recent orders</h3><Link to="/admin/orders">View all →</Link></div>
        {orders.length ? (
          <div className="admin-table-scroll">
            <table><thead><tr><th>Order</th><th>Customer</th><th>Status</th><th>Total</th></tr></thead>
              <tbody>{orders.slice(0, 5).map((order) => (
                <tr key={order._id}>
                  <td>#{String(order._id).slice(-8).toUpperCase()}</td>
                  <td>{order.address?.fullName || order.user?.name || "Customer"}</td>
                  <td>{order.status || "pending"}</td>
                  <td>{formatCurrency(order.totalAmount)}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : !error ? <p className="admin-empty">No orders yet.</p> : null}
      </section>
    </section>
  );
};

export default AdminDashboard;
