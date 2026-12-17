import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { formatCurrency } from "../utils/currency";
import "../styles/profile.css";
import { apiUrl } from "../services/api";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    if (!user?.token) {
      navigate("/login", { replace: true, state: { from: "/profile" } });
      return undefined;
    }

    const controller = new AbortController();
    const loadOrders = async () => {
      setIsLoading(true);
      setError("");

      try {
        const response = await fetch(apiUrl("/api/orders/myOrders"), {
          headers: { Authorization: `Bearer ${user.token}` },
          signal: controller.signal,
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(data.message || "Unable to load your orders.");
        }
        if (!Array.isArray(data)) {
          throw new Error("We couldn't read your order history. Please try again.");
        }
        setOrders(data);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message || "Unable to load your orders. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadOrders();
    return () => controller.abort();
  }, [navigate, reloadCount, user?.token]);

  if (!user?.token) {
    return null;
  }

  const completedOrders = orders.filter((order) => order.status === "delivered").length;
  const lifetimeTotal = orders.reduce((total, order) => total + (Number(order.totalAmount) || 0), 0);
  const initials = (user.name || user.email || "O")
    .split(/[\s@]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  return (
    <main className="profile-page">
      <div className="profile-shell">
        <header className="profile-heading">
          <div>
            <span className="profile-kicker">YOUR ORVEXA ACCOUNT</span>
            <h1>My profile</h1>
            <p>Your account details and everything you’ve ordered, all in one place.</p>
          </div>
          <Link className="profile-shop-link" to="/shop">Continue shopping <span aria-hidden="true">→</span></Link>
        </header>

        <div className="profile-layout">
          <aside className="profile-sidebar">
            <section className="profile-account-card" aria-labelledby="profile-account-title">
              <div className="profile-avatar" aria-hidden="true">{initials}</div>
              <p className="profile-account-label">ACCOUNT DETAILS</p>
              <h2 id="profile-account-title">{user.name || "Orvexa customer"}</h2>
              <p className="profile-account-email">{user.email}</p>
              <div className="profile-account-role">{user.role === "admin" ? "Administrator" : "Customer account"}</div>
              <div className="profile-account-divider" />
              <dl className="profile-account-info">
                <div>
                  <dt>Name</dt>
                  <dd>{user.name || "—"}</dd>
                </div>
                <div>
                  <dt>Email</dt>
                  <dd>{user.email || "—"}</dd>
                </div>
              </dl>
            </section>

            <section className="profile-stats" aria-label="Order summary">
              <div>
                <span>Total orders</span>
                <strong>{isLoading ? "—" : orders.length}</strong>
              </div>
              <div>
                <span>Delivered</span>
                <strong>{isLoading ? "—" : completedOrders}</strong>
              </div>
              <div>
                <span>Order value</span>
                <strong>{isLoading ? "—" : formatCurrency(lifetimeTotal)}</strong>
              </div>
            </section>
          </aside>

          <section className="profile-orders" aria-labelledby="profile-orders-title">
            <div className="profile-orders-heading">
              <div>
                <span className="profile-kicker">YOUR PURCHASES</span>
                <h2 id="profile-orders-title">My orders</h2>
              </div>
              {!isLoading && !error && (
                <span className="profile-order-count">
                  {orders.length} {orders.length === 1 ? "order" : "orders"}
                </span>
              )}
            </div>

            {isLoading ? (
              <div className="profile-feedback" role="status">
                <span className="profile-loader" aria-hidden="true" />
                <p>Loading your orders…</p>
              </div>
            ) : error ? (
              <div className="profile-feedback profile-feedback--error" role="alert">
                <p>{error}</p>
                <button type="button" onClick={() => setReloadCount((count) => count + 1)}>
                  Try again
                </button>
              </div>
            ) : orders.length === 0 ? (
              <div className="profile-empty">
                <span className="profile-empty-icon" aria-hidden="true">O</span>
                <h3>No orders yet</h3>
                <p>When you place an order, its status and details will appear here.</p>
                <Link to="/shop">Explore the collection <span aria-hidden="true">→</span></Link>
              </div>
            ) : (
              <div className="profile-order-list">
                {orders.map((order, index) => {
                  const orderId = order._id || order.id || `order-${index}`;
                  const orderItems = Array.isArray(order.items) ? order.items : [];
                  const status = (order.status || "pending").toLowerCase();
                  const address = order.address || {};

                  return (
                    <article className="profile-order-card" key={orderId}>
                      <header className="profile-order-card-heading">
                        <div>
                          <span className="profile-order-reference">ORDER</span>
                          <h3 title={orderId}>#{String(orderId).slice(-8).toUpperCase()}</h3>
                        </div>
                        <span className={`profile-order-status profile-order-status--${status}`}>
                          {order.status || "Pending"}
                        </span>
                      </header>

                      <div className="profile-order-items">
                        {orderItems.map((item, itemIndex) => {
                          const product = item.productId && typeof item.productId === "object"
                            ? item.productId
                            : null;
                          const quantity = Math.max(1, Number(item.quantity) || 1);
                          const price = Number(item.price ?? product?.price) || 0;
                          const itemName = product?.name || "Product";

                          return (
                            <div className="profile-order-item" key={item._id || `${itemName}-${itemIndex}`}>
                              <div>
                                <strong>{itemName}</strong>
                                <span>Qty {quantity} · {formatCurrency(price)} each</span>
                              </div>
                              <strong>{formatCurrency(price * quantity)}</strong>
                            </div>
                          );
                        })}
                      </div>

                      <footer className="profile-order-footer">
                        <div>
                          <span>Payment</span>
                          <strong>{order.paymentStatus || "Pending"}</strong>
                        </div>
                        <div>
                          <span>Ship to</span>
                          <strong>{[address.city, address.country].filter(Boolean).join(", ") || "Address on order"}</strong>
                        </div>
                        <div className="profile-order-total">
                          <span>Total</span>
                          <strong>{formatCurrency(order.totalAmount)}</strong>
                        </div>
                      </footer>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default Profile;
