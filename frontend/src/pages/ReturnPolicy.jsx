import { Link } from "react-router-dom";
import "../styles/return-policy.css";

const ReturnPolicy = () => (
  <main className="returns-page">
    <header className="returns-hero">
      <div className="returns-hero__inner">
        <span className="returns-kicker">HERE TO HELP</span>
        <h1>Returns <span>&amp; refunds</span></h1>
        <p>We want you to feel good about every Orvexa find. Here’s how to send an item back if it isn’t right for you.</p>
        <div className="returns-summary" aria-label="Return policy summary">
          <div><strong>30 days</strong><span>to request a return</span></div>
          <div><strong>Unused</strong><span>in original condition</span></div>
          <div><strong>Easy steps</strong><span>we’ll guide you through</span></div>
        </div>
      </div>
    </header>

    <div className="returns-content">
      <nav className="returns-toc" aria-label="Return policy sections">
        <span>ON THIS PAGE</span>
        <a href="#eligibility">Eligibility</a>
        <a href="#request">How to request</a>
        <a href="#refunds">Refunds</a>
        <a href="#exceptions">Exceptions</a>
      </nav>

      <div className="returns-sections">
        <section id="eligibility" className="returns-section">
          <span className="returns-section__index">01</span>
          <div>
            <h2>Is my item eligible?</h2>
            <p>You can request a return within 30 days of delivery. Items should be unused and returned in their original condition, with packaging and included accessories where possible.</p>
            <p>Please contact us before sending anything back so we can provide the right return instructions for your order.</p>
          </div>
        </section>

        <section id="request" className="returns-section">
          <span className="returns-section__index">02</span>
          <div>
            <h2>How to request a return</h2>
            <ol className="returns-steps">
              <li><span>1</span><div><strong>Get in touch</strong><p>Contact our support team with your order number and the item you’d like to return.</p></div></li>
              <li><span>2</span><div><strong>Follow the instructions</strong><p>We’ll confirm whether the item is eligible and share the return steps.</p></div></li>
              <li><span>3</span><div><strong>Pack it carefully</strong><p>Include the item and its accessories, and keep your shipping receipt until the return is complete.</p></div></li>
            </ol>
          </div>
        </section>

        <section id="refunds" className="returns-section">
          <span className="returns-section__index">03</span>
          <div>
            <h2>Refunds</h2>
            <p>Once your return arrives and is checked, we’ll let you know whether it has been approved. Approved refunds are sent to the original payment method. Your bank or payment provider may take additional time to post the credit.</p>
            <p>Original shipping charges and return shipping costs may not be refundable. We’ll confirm any applicable costs before you send your return.</p>
          </div>
        </section>

        <section id="exceptions" className="returns-section">
          <span className="returns-section__index">04</span>
          <div>
            <h2>A few things to know</h2>
            <p>Items that are used, incomplete, or damaged after delivery may not qualify for a return. If your order arrives damaged or you receive the wrong item, contact us as soon as possible with your order number and a description of the issue so we can help.</p>
            <p>This policy applies to purchases made directly through Orvexa. Items purchased from another retailer must be returned to that retailer under its return policy.</p>
          </div>
        </section>

        <aside className="returns-help">
          <div><span className="returns-kicker">NEED A HAND?</span><h2>We’re here to help.</h2><p>Have a question about an order or return? Our team can help you figure out the next step.</p></div>
          <Link to="/">Back to Orvexa <span aria-hidden="true">→</span></Link>
        </aside>
      </div>
    </div>
  </main>
);

export default ReturnPolicy;
