import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import "../styles/product-detail.css";
import { formatCurrency } from "../utils/currency";
import { apiUrl } from "../services/api";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [imageFailed, setImageFailed] = useState(false);
  const [cartToast, setCartToast] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    const controller = new AbortController();

    const fetchProduct = async () => {
      setLoading(true);
      setError("");
      setProduct(null);
      setImageFailed(false);

      try {
        const response = await fetch(apiUrl(`products/${encodeURIComponent(id)}`), {
          signal: controller.signal,
        });

        if (!response.ok) {
          const body = await response.json().catch(() => null);
          throw new Error(body?.message || "Failed to fetch product details");
        }

        const data = await response.json();
        setProduct(data);
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") {
          console.error("Error fetching product details:", fetchError);
          setError(fetchError.message || "Product not found.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchProduct();
    return () => controller.abort();
  }, [id]);

  useEffect(() => {
    if (!cartToast) return undefined;

    const timeoutId = window.setTimeout(() => setCartToast(null), 4500);
    return () => window.clearTimeout(timeoutId);
  }, [cartToast]);

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart({
        productId: product._id || product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1

      }));
      setCartToast({
        name: product.name,
        image: product.image || product.imageUrl || null,
      });
    }
  }
if (loading) {
    return <div>Loading...</div>;
  }

  if (!product) {
    return <div role="alert">{error || "Product not found."}</div>;
  }

  const stock = Number(product.stock) || 0;
  const price = Number(product.price) || 0;
  const rating = Number(product.ratings) || 0;
  const reviewCount = Number(product.numberOfReviews) || 0;
  const inStock = stock > 0;
  const image = product.image || product.imageUrl || null;








  return (
    <>
      <div className="product-detail-container">
        <div className="product-detail-image">
          {image && !imageFailed ? (
            <img src={image} alt={product.name || "Product"} onError={() => setImageFailed(true)} />
          ) : (
            <div className="no-image">No Image Available</div>
          )}
        </div>

        <div className="product-detail-info">
          {product.category && <p className="product-detail-category">{product.category}</p>}
          <h2>{product.name || "Orvexa product"}</h2>
          <p className="product-detail-price">{formatCurrency(price)}</p>
          <p className="product-detail-description">{product.description || "No description available."}</p>
          {(rating > 0 || reviewCount > 0) && (
            <p className="product-detail-rating">
              {rating > 0 ? `${rating.toFixed(1)} / 5` : "No rating"}
              {reviewCount > 0 && ` (${reviewCount} ${reviewCount === 1 ? "review" : "reviews"})`}
            </p>
          )}
          <p className={`product-detail-stock ${inStock ? "in-stock" : "out-of-stock"}`}>
            {inStock ? `In Stock (${stock} available)` : "Out of Stock"}
          </p>
          <button
            className="add-to-cart-button"
            onClick={handleAddToCart}
            disabled={!inStock}
          >
            Add to Cart
          </button>
          <Link to="/cart" className="go-to-cart-link">
            Go to Cart
          </Link>
        </div>
      </div>
      {cartToast && (
        <div className="cart-toast" role="status" aria-live="polite">
          <span className="cart-toast-check" aria-hidden="true">✓</span>
          {cartToast.image ? (
            <img className="cart-toast-image" src={cartToast.image} alt="" />
          ) : (
            <span className="cart-toast-image cart-toast-placeholder" aria-hidden="true">O</span>
          )}
          <div className="cart-toast-copy">
            <strong>Added to your bag</strong>
            <span>{cartToast.name}</span>
            <Link to="/cart">View bag <span aria-hidden="true">→</span></Link>
          </div>
          <button
            className="cart-toast-close"
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setCartToast(null)}
          >
            ×
          </button>
          <span className="cart-toast-timer" aria-hidden="true" />
        </div>
      )}
    </>
  );
};

export default ProductDetail;
