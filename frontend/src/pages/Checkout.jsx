import { useContext, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { clearCart } from "../redux/cartSlice";
import "../styles/checkout.css";
import { formatCurrency } from "../utils/currency";
import { apiUrl } from "../services/api";

const loadRazorpay = () => new Promise((resolve, reject) => {
  if (window.Razorpay) {
    resolve();
    return;
  }

  const existingScript = document.querySelector('script[data-razorpay-checkout]');
  if (existingScript) {
    existingScript.addEventListener("load", resolve, { once: true });
    existingScript.addEventListener("error", () => reject(new Error("Unable to load secure checkout.")), { once: true });
    return;
  }

  const script = document.createElement("script");
  script.src = "https://checkout.razorpay.com/v1/checkout.js";
  script.async = true;
  script.dataset.razorpayCheckout = "true";
  script.onload = resolve;
  script.onerror = () => {
    script.remove();
    reject(new Error("Unable to load secure checkout."));
  };
  document.body.appendChild(script);
});

const Checkout = () => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [address, setAddress] = useState({
    fullName: user?.name || "",
    email: user?.email || "",
    street: "",
    city: "",
    postalCode: "",
    country: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pendingPayment, setPendingPayment] = useState(null);
  const itemCount = items.reduce((total, item) => total + (Number(item.quantity) || 1), 0);
  const subtotal = items.reduce(
    (total, item) => total + (Number(item.price) || 0) * (Number(item.quantity) || 1),
    0,
  );

  const verifyPayment = async (paymentResponse) => {
    const response = await fetch(apiUrl("/api/payments/verify"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${user.token}`,
      },
      body: JSON.stringify(paymentResponse),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.message || "Payment completed, but order confirmation failed.");
    }

    dispatch(clearCart());
    setPendingPayment(null);
    navigate("/order-success", {
      replace: true,
      state: {
        orderId: data.orderId,
        email: address.email,
        itemCount,
        total: subtotal,
        customerName: address.fullName,
        shippingAddress: {
          street: address.street,
          city: address.city,
          postalCode: address.postalCode,
          country: address.country,
        },
      },
    });
  };

  const handlePayment = async (event) => {
    event.preventDefault();
    setError("");

    if (!user?.token) {
      setError("Sign in to continue to payment.");
      return;
    }

    setIsSubmitting(true);
    try {
      await loadRazorpay();
      const response = await fetch(apiUrl("/api/payments/order"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.productId || item._id || item.id,
            quantity: Number(item.quantity) || 1,
          })),
          address,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.message || "Unable to start payment. Please try again.");
      }

      if (data.order.currency !== "INR" || data.order.amount !== Math.round(subtotal * 100)) {
        throw new Error("A product price changed. Refresh the page and review your cart before paying.");
      }

      const razorpay = new window.Razorpay({
        key: data.keyId,
        amount: data.order.amount,
        currency: data.order.currency,
        name: "Orvexa",
        description: "Your Orvexa order",
        order_id: data.order.id,
        prefill: {
          name: address.fullName,
          email: address.email,
        },
        theme: { color: "#f59e0b" },
        handler: async (paymentResponse) => {
          setPendingPayment(paymentResponse);
          try {
            await verifyPayment(paymentResponse);
          } catch (verificationError) {
            setError(verificationError.message || "Payment completed, but order confirmation failed.");
          } finally {
            setIsSubmitting(false);
          }
        },
        modal: {
          ondismiss: () => setIsSubmitting(false),
        },
      });

      razorpay.on("payment.failed", (paymentFailure) => {
        setError(paymentFailure.error?.description || "Payment was not completed. You can try again.");
        setIsSubmitting(false);
      });
      razorpay.open();
    } catch (paymentError) {
      setError(paymentError.message || "Unable to start payment. Please try again.");
      setIsSubmitting(false);
    }
  };

  const retryVerification = async () => {
    if (!pendingPayment) return;
    setIsSubmitting(true);
    setError("");
    try {
      await verifyPayment(pendingPayment);
    } catch (verificationError) {
      setError(verificationError.message || "Order confirmation failed. Please retry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateAddress = (event) => {
    const { name, value } = event.target;
    setAddress((current) => ({ ...current, [name]: value }));
  };

  if (items.length === 0) {
    return (
      <main className="checkout-page">
        <div className="checkout-shell">
          <section className="checkout-empty">
            <span className="checkout-kicker">YOUR ORVEXA ORDER</span>
            <h1>Your bag is empty</h1>
            <p>Add something you love before heading to checkout.</p>
            <Link className="checkout-button" to="/shop">Explore the collection <span aria-hidden="true">→</span></Link>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-shell">
        <header className="checkout-heading">
          <div>
            <span className="checkout-kicker">ALMOST YOURS</span>
            <h1>Checkout</h1>
            <p>Review your items and enter your delivery details.</p>
          </div>
          <Link className="checkout-back-link" to="/cart">← Back to cart</Link>
        </header>

        <div className="checkout-layout">
          <section className="checkout-form-panel" aria-labelledby="delivery-title">
            <div className="checkout-section-heading">
              <span>01</span>
              <div>
                <h2 id="delivery-title">Delivery information</h2>
                <p>Where should we send your order?</p>
              </div>
            </div>

            <form className="checkout-form" onSubmit={handlePayment}>
              <div className="checkout-fields">
                <div className="checkout-field">
                  <label htmlFor="checkout-name">Full name</label>
                  <input id="checkout-name" name="fullName" autoComplete="name" placeholder="Your full name" value={address.fullName} onChange={updateAddress} required />
                </div>
                <div className="checkout-field">
                  <label htmlFor="checkout-email">Email address</label>
                  <input id="checkout-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={address.email} onChange={updateAddress} required />
                </div>
                <div className="checkout-field checkout-field--wide">
                  <label htmlFor="checkout-street">Street address</label>
                  <input id="checkout-street" name="street" autoComplete="street-address" placeholder="Street and house number" value={address.street} onChange={updateAddress} required />
                </div>
                <div className="checkout-field">
                  <label htmlFor="checkout-city">City</label>
                  <input id="checkout-city" name="city" autoComplete="address-level2" placeholder="City" value={address.city} onChange={updateAddress} required />
                </div>
                <div className="checkout-field">
                  <label htmlFor="checkout-postal">Postal code</label>
                  <input id="checkout-postal" name="postalCode" autoComplete="postal-code" placeholder="Postal code" value={address.postalCode} onChange={updateAddress} required />
                </div>
                <div className="checkout-field checkout-field--wide">
                  <label htmlFor="checkout-country">Country</label>
                  <input id="checkout-country" name="country" autoComplete="country-name" placeholder="Country" value={address.country} onChange={updateAddress} required />
                </div>
              </div>
              {error && <p className="checkout-error" role="alert">{error}</p>}
              <button
                className={`checkout-button checkout-pay-button${!user?.token ? " checkout-button--disabled" : ""}`}
                type="submit"
                disabled={!user?.token || isSubmitting || Boolean(pendingPayment)}
              >
                {isSubmitting ? "Processing..." : "Pay securely"}
              </button>
              {pendingPayment && (
                <button className="checkout-retry" type="button" onClick={retryVerification} disabled={isSubmitting}>
                  Retry order confirmation
                </button>
              )}
            </form>

            <div className="checkout-payment-note" role="status">
              <span aria-hidden="true">i</span>
              <p>
                <strong>Secure payment in INR.</strong> Payments are processed by Razorpay.
                {!user?.token && <> <Link to="/login" state={{ from: "/checkout" }}>Sign in</Link> to continue.</>}
              </p>
            </div>
          </section>

          <aside className="checkout-summary" aria-label="Order summary">
            <div className="checkout-summary-heading">
              <div>
                <span className="checkout-kicker">YOUR BAG</span>
                <h2>Order summary</h2>
              </div>
              <span className="checkout-item-count">{itemCount} {itemCount === 1 ? "item" : "items"}</span>
            </div>

            <div className="checkout-items">
              {items.map((item, index) => {
                const quantity = Math.max(1, Number(item.quantity) || 1);
                const image = item.image || item.imageUrl;
                return (
                  <article className="checkout-item" key={item.id || item._id || item.productId || index}>
                    <div className="checkout-item-image">
                      {image ? <img src={image} alt={item.name || "Product"} /> : <span aria-hidden="true">O</span>}
                      <span className="checkout-item-quantity">{quantity}</span>
                    </div>
                    <div className="checkout-item-info">
                      <h3>{item.name || "Orvexa product"}</h3>
                      <p>{formatCurrency(item.price)} each</p>
                    </div>
                    <strong>{formatCurrency((Number(item.price) || 0) * quantity)}</strong>
                  </article>
                );
              })}
            </div>

            <div className="checkout-totals">
              <div><span>Subtotal</span><strong>{formatCurrency(subtotal)}</strong></div>
              <div><span>Shipping</span><span className="checkout-calculated">{formatCurrency(0)}</span></div>
              <div className="checkout-total"><span>Estimated total</span><strong>{formatCurrency(subtotal)}</strong></div>
              <p>The amount is calculated from current product prices and charged in INR.</p>
            </div>

            <Link className="checkout-continue" to="/shop">Continue shopping <span aria-hidden="true">→</span></Link>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Checkout;
