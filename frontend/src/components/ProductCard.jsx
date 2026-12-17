import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/product.css";
import { formatCurrency } from "../utils/currency";

const ProductCard = ({ product }) => {
  const productId = product._id || product.id;
  const imageUrl = product.image || product.imageUrl;
  const stock = Number(product.stock) || 0;
  const rating = Number(product.ratings) || 0;
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="product-card">
      <Link to={`/products/${productId}`} className="product-link" aria-label={`View ${product.name}`} />
      {imageUrl && !imageFailed ? (
        <img
          src={imageUrl}
          alt={product.name}
          className="product-image"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="product-image product-image-placeholder" role="img" aria-label={`${product.name} image unavailable`}>
          Image unavailable
        </div>
      )}
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">{formatCurrency(product.price)}</p>
        {product.category && <p className="product-category">{product.category}</p>}
        {rating > 0 && <p className="product-rating">{rating.toFixed(1)} / 5</p>}
        <p className="product-stock">{stock > 0 ? `In Stock (${stock})` : "Out of Stock"}</p>
        <Link to={`/products/${productId}`} className="view-details-button">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
