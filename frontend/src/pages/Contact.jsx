import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/contact.css";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "General question",
    orderNumber: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(`${form.topic}${form.orderNumber ? ` - Order ${form.orderNumber}` : ""}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nTopic: ${form.topic}\n` +
      `${form.orderNumber ? `Order number: ${form.orderNumber.trim()}\n` : ""}\n${form.message.trim()}`,
    );

    window.location.href = `mailto:support@orvexa.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <main className="contact-page">
      <header className="contact-hero">
        <div className="contact-hero__copy">
          <span className="contact-kicker">CUSTOMER SUPPORT</span>
          <h1>How can we <span>help?</span></h1>
          <p>Questions about an order, a product, or a return? Send us a message and we’ll point you in the right direction.</p>
        </div>
      </header>

      <section className="contact-layout" aria-label="Contact Orvexa">
        <aside className="contact-details">
          <span className="contact-kicker">GET IN TOUCH</span>
          <h2>We’re happy to hear from you.</h2>

          <div className="contact-detail">
            <span>Email</span>
            <a href="mailto:support@orvexa.com">support@orvexa.com</a>
          </div>
          <div className="contact-detail">
            <span>Typical response</span>
            <p>Within 1–2 business days</p>
          </div>
          <div className="contact-detail">
            <span>Popular help</span>
            <Link to="/returns">Returns &amp; refunds</Link>
          </div>
        </aside>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form__row">
            <div className="contact-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="contact-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="contact-form__row">
            <div className="contact-field">
              <label htmlFor="contact-topic">What can we help with?</label>
              <select id="contact-topic" name="topic" value={form.topic} onChange={handleChange}>
                <option>General question</option>
                <option>Order support</option>
                <option>Product information</option>
                <option>Return or refund</option>
                <option>Payment issue</option>
              </select>
            </div>
            <div className="contact-field">
              <label htmlFor="contact-order">Order number <span>(optional)</span></label>
              <input
                id="contact-order"
                name="orderNumber"
                type="text"
                placeholder="ORV-000000"
                value={form.orderNumber}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="contact-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="6"
              placeholder="Tell us what happened and how we can help..."
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          {submitted && (
            <p className="contact-status" role="status">
              Your email app should open with the message ready to send.
            </p>
          )}

          <button className="contact-submit" type="submit">Send message <span aria-hidden="true">→</span></button>
        </form>
      </section>
    </main>
  );
};

export default Contact;
