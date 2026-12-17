import { Link } from "react-router-dom";
import "../styles/legal.css";

const Disclaimer = () => (
  <main className="legal-page">
    <header className="legal-hero">
      <div className="legal-hero__inner">
        <span className="legal-kicker">ORVEXA INFORMATION</span>
        <h1>Website <span>disclaimer</span></h1>
        <p>A few helpful notes about the information and content you find on Orvexa.</p>
      </div>
    </header>

    <article className="legal-document">
      <p className="legal-updated">Last updated: November 24, 2026</p>

      <section className="legal-section">
        <span className="legal-section__index">01</span>
        <div>
          <h2>Website information</h2>
          <p>We work to keep the information on this website clear and current. Product details, images, prices, availability, and descriptions are provided for general shopping purposes and may change. Colors and appearance can also vary depending on your display.</p>
          <p>Please review the details shown on the product page and at checkout before placing an order. If you spot something that seems incorrect, contact our support team before relying on it.</p>
        </div>
      </section>

      <section className="legal-section">
        <span className="legal-section__index">02</span>
        <div>
          <h2>Product use and results</h2>
          <p>Product descriptions are intended to help you understand the items we offer. They are not a substitute for instructions, professional advice, or safety information supplied with a product. Follow the manufacturer’s directions and use each item as intended.</p>
        </div>
      </section>

      <section className="legal-section">
        <span className="legal-section__index">03</span>
        <div>
          <h2>External websites</h2>
          <p>Our website may include links to third-party websites for convenience. Those sites are operated independently, and Orvexa does not control or maintain their content, availability, or privacy practices. Review their terms and policies before using them.</p>
        </div>
      </section>

      <section className="legal-section">
        <span className="legal-section__index">04</span>
        <div>
          <h2>Questions about an order?</h2>
          <p>This disclaimer does not change any rights that apply to your purchase under local law. For order questions, review our <Link to="/returns">Returns &amp; refunds policy</Link> or reach out to our support team.</p>
        </div>
      </section>

      <aside className="legal-note">
        <span className="legal-kicker">NEED MORE DETAILS?</span>
        <p>See how we handle personal information in our <Link to="/privacy">Privacy Policy</Link>.</p>
      </aside>
    </article>
  </main>
);

export default Disclaimer;
