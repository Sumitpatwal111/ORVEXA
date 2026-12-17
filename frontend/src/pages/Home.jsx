import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { apiUrl } from "../services/api";


const Home = () => {
  const [products, setProducts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [productError, setProductError] = React.useState("");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.hash === "#featured-products") {
      requestAnimationFrame(() => {
        document.getElementById("featured-products")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }
  }, [location.hash]);

  const handleShopNow = (event) => {
    event.preventDefault();
    navigate("/shop#featured-products");
    requestAnimationFrame(() => {
      document.getElementById("featured-products")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(apiUrl("products"));
        if (!response.ok) {
          throw new Error(`Product request failed (${response.status})`);
        }
        const data = await response.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching products:", error);
        setProductError("We couldn't load products. Make sure the Orvexa API is running and try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="home">
      <section className="hero-banner" aria-labelledby="home-hero-title">
        <div className="hero-copy">
          <span className="hero-kicker">THE ORVEXA EDIT</span>
          <h1 id="home-hero-title">Everyday upgrades, picked for you.</h1>
          <p>Discover feel-good tech and useful essentials to make every day a little better.</p>
          <Link to="/shop#featured-products" onClick={handleShopNow} className="shop-button">Shop Now <span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <h2 id="featured-products">Featured Products</h2>
      {loading ? (
        <p>Loading products...</p>
      ) : productError ? (
        <p role="status">{productError}</p>
      ) : products.length === 0 ? (
        <p>No products have been added yet.</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product._id || product.id} product={product} />
          ))}
        </div>
      )}


    </div>
  );
}

export default Home;
