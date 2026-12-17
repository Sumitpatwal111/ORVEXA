import { Link } from "react-router-dom";
import "../styles/footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <Link to="/" className="site-footer__logo" aria-label="Orvexa home">
              <span className="site-footer__mark" aria-hidden="true">
                O
              </span>
              <span>Orvexa</span>
            </Link>
            <p>
              Thoughtful finds for everyday life. Discover pieces that make
              every day a little better.
            </p>
          </div>

          <nav className="site-footer__nav" aria-label="Shop">
            <h2>Explore</h2>
            <ul>
              <li>
                <Link to="/shop">Shop all</Link>
              </li>
              <li>
                <Link to="/about">About us</Link>
              </li>
            </ul>
          </nav>

          <nav className="site-footer__nav" aria-label="Customer service">
            <h2>Here to help</h2>
            <ul>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy policy</Link>
              </li>
              <li>
                <Link to="/returns">Returns &amp; refunds</Link>
              </li>
              <li>
                <Link to="/disclaimer">Disclaimer</Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="site-footer__bottom">
          <p>&copy; {new Date().getFullYear()} Orvexa. All rights reserved.</p>
          <p className="site-footer__note">Made for smarter everyday shopping.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
