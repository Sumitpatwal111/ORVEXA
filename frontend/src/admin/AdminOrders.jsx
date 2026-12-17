import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { formatCurrency } from "../utils/currency";
import { asList, request } from "./api";

const AdminOrders = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState("");

  useEffect(() => {
    let active = true;
    request("/api/orders", user.token).then((data) => {
      if (active) setOrders(asList(data, "orders"));
    }).catch((loadError) => {
      if (active) setError(loadError.message || "Unable to load orders.");
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [user.token]);

  const changeStatus = async (order, status) => {
    setSavingId(order._id);
    setError("");
    try {
      const data = await request(`/api/orders/${order._id}/status`, user.token, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      setOrders((current) => current.map((item) => item._id === order._id ? (data.order || { ...item, status }) : item));
    } catch (updateError) {
      setError(updateError.message || "Unable to update order status.");
    } finally {
      setSavingId("");
    }
  };

  return (
    <section>
      <div className="admin-title"><span>FULFILLMENT</span><h2>Orders</h2></div>
      {error && <p className="admin-error" role="alert">{error}</p>}
      {loading ? <p className="admin-empty">Loading orders…</p> : orders.length ? (
        <div className="admin-order-list">{orders.map((order) => (
          <article className="admin-card admin-order" key={order._id}>
            <header><div><span>ORDER</span><h3>#{String(order._id).slice(-8).toUpperCase()}</h3></div><strong>{formatCurrency(order.totalAmount)}</strong></header>
            <p>{order.address?.fullName || order.user?.name || "Customer"} · {order.address?.email || order.user?.email || "—"}</p>
            <p>{(order.items || []).map((item) => `${item.productId?.name || "Product"} × ${item.quantity}`).join(", ")}</p>
            <div className="admin-order-bottom">
              <span>Payment: {order.paymentStatus || "pending"}</span>
              <label>Status
                <select value={order.status || "pending"} onChange={(event) => changeStatus(order, event.target.value)} disabled={savingId === order._id}>
                  {["pending", "shipped", "delivered", "cancelled"].map((status) => <option key={status} value={status}>{status}</option>)}
                </select>
                {savingId === order._id && <small>Saving…</small>}
              </label>
            </div>
          </article>
        ))}</div>
      ) : <p className="admin-empty">No orders yet.</p>}
    </section>
  );
};

export default AdminOrders;
