import { Link } from "react-router-dom";
import "../styles/legal.css";

const PrivacyPolicy = () => (
  <main className="legal-page">
    <header className="legal-hero">
      <div className="legal-hero__inner">
        <span className="legal-kicker">YOUR PRIVACY MATTERS</span>
        <h1>Privacy <span>policy</span></h1>
        <p>This page explains the kinds of information an online store may handle and how Orvexa uses it to support your shopping experience.</p>
      </div>
    </header>

    <article className="legal-document">
      <p className="legal-updated">Last updated: November 24, 2026</p>
      <p className="legal-intro">When you browse or shop with Orvexa, information may be collected or provided so we can operate the store, process orders, and respond to you. The information actually collected depends on the features you use.</p>

      <section className="legal-section">
        <span className="legal-section__index">01</span>
        <div>
          <h2>Information we may handle</h2>
          <ul>
            <li><strong>Order and contact details:</strong> such as your name, email, shipping address, order contents, and details you send to support.</li>
            <li><strong>Account details:</strong> if you create an account, information needed to identify and manage that account.</li>
            <li><strong>Payment details:</strong> payments are handled through the payment service used at checkout. We do not need your full card number to provide order support.</li>
            <li><strong>Device and usage data:</strong> technical information such as browser type, pages visited, and basic diagnostic data may be collected to operate and improve the website.</li>
          </ul>
        </div>
      </section>

      <section className="legal-section">
        <span className="legal-section__index">02</span>
        <div>
          <h2>How information is used</h2>
          <p>Information may be used to process and deliver orders, manage accounts, provide customer support, maintain website security, troubleshoot issues, and improve the store. Where required, we’ll ask for your choice before using information for optional purposes such as marketing.</p>
        </div>
      </section>

      <section className="legal-section">
        <span className="legal-section__index">03</span>
        <div>
          <h2>When information is shared</h2>
          <p>Some information may be shared with service providers that help operate the store, such as payment, hosting, analytics, shipping, and customer-support providers. They should only receive information needed for the services they provide. Information may also be disclosed when required by law or needed to protect the store, customers, or others.</p>
        </div>
      </section>

      <section className="legal-section">
        <span className="legal-section__index">04</span>
        <div>
          <h2>Cookies and similar technologies</h2>
          <p>The website or its service providers may use cookies or similar technologies for essential site functions, preferences, analytics, or other features. You can manage cookies through your browser settings. Disabling them may affect how parts of the site work.</p>
        </div>
      </section>

      <section className="legal-section">
        <span className="legal-section__index">05</span>
        <div>
          <h2>Retention and security</h2>
          <p>Information is kept for as long as needed for the purposes described here, including order records, support, legal obligations, and resolving disputes. We use reasonable safeguards, but no method of storing or sending data can be guaranteed completely secure.</p>
        </div>
      </section>

      <section className="legal-section">
        <span className="legal-section__index">06</span>
        <div>
          <h2>Your choices and requests</h2>
          <p>Depending on where you live, you may have rights to access, correct, delete, or restrict certain uses of your personal information. You can also opt out of marketing messages using the unsubscribe link in the message. Contact our support team to make a privacy request.</p>
        </div>
      </section>

      <section className="legal-section">
        <span className="legal-section__index">07</span>
        <div>
          <h2>Children’s privacy</h2>
          <p>Orvexa is intended for a general audience and is not designed to collect personal information from children who are not permitted to use online shopping services under applicable law. If you believe a child has provided personal information, contact us so it can be reviewed.</p>
        </div>
      </section>

      <section className="legal-section">
        <span className="legal-section__index">08</span>
        <div>
          <h2>Policy updates</h2>
          <p>We may update this policy as the store or its practices change. The latest version and update date will appear on this page.</p>
        </div>
      </section>

      <aside className="legal-note">
        <span className="legal-kicker">QUESTIONS?</span>
        <p>For information about returns and order handling, visit our <Link to="/returns">Returns &amp; refunds policy</Link>.</p>
      </aside>
    </article>
  </main>
);

export default PrivacyPolicy;
