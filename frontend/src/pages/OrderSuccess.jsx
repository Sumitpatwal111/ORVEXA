import { Link, useLocation } from "react-router-dom";
import "../styles/order-success.css";
import { formatCurrency } from "../utils/currency";

const OrderSuccess = () => {
  const location = useLocation();
  const order = location.state || {};
  const shippingAddress = order.shippingAddress || {};
  const addressLines = [
    shippingAddress.street,
    [shippingAddress.city, shippingAddress.postalCode].filter(Boolean).join(", "),
    shippingAddress.country,
  ].filter(Boolean);

  return (
    <main className="order-success-page">
      <div className="order-success-shell">
        <section className="order-success-card" aria-labelledby="order-success-title">
          <div className="order-success-status">
            <div className="order-success-check" aria-hidden="true">
              <span />
            </div>
            <span>ORDER CONFIRMED</span>
          </div>

          <div className="order-success-heading">
            <p className="order-success-overline">THANK YOU{order.customerName ? `, ${order.customerName}` : ""}</p>
            <h1 id="order-success-title">Your order is confirmed.</h1>
            <p>
              We've received your payment and are preparing your order for shipment.
              {order.email && <> A confirmation will be sent to <strong>{order.email}</strong>.</>}
            </p>
          </div>

          <div className="order-success-details">
            <div className="order-success-detail">
              <span>Order reference</span>
              <strong>{order.orderId || "Pending confirmation"}</strong>
            </div>
            {Number(order.itemCount) > 0 && (
              <div className="order-success-detail">
                <span>Items</span>
                <strong>{order.itemCount} {order.itemCount === 1 ? "item" : "items"}</strong>
              </div>
            )}
            {Number(order.total) >= 0 && (
              <div className="order-success-detail">
                <span>Order total</span>
                <strong>{formatCurrency(order.total)}</strong>
              </div>
            )}
          </div>

          {addressLines.length > 0 && (
            <div className="order-success-address">
              <span>Shipping to</span>
              <address>{addressLines.map((line) => <span key={line}>{line}</span>)}</address>
            </div>
          )}

          <div className="order-success-actions">
            <Link className="order-success-primary" to="/shop">
              Continue shopping <span aria-hidden="true">→</span>
            </Link>
            <Link className="order-success-secondary" to="/">
              Return to home
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};

export default OrderSuccess;
