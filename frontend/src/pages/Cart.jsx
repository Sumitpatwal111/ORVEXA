import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { clearCart, removeFromCart, updateQuantity } from "../redux/cartSlice";
import "../styles/cart.css";
import { formatCurrency } from "../utils/currency";

const getProductId = (item) => item.id || item._id || item.productId;

const Cart = () => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const itemCount = items.reduce((total, item) => total + (Number(item.quantity) || 1), 0);
  const subtotal = items.reduce(
    (total, item) => total + (Number(item.price) || 0) * (Number(item.quantity) || 1),
    0,
  );

  return (
    <main className="cart-page">
      <div className="cart-shell">
        <div className="cart-heading">
          <div>
            <p className="cart-eyebrow">YOUR ORVEXA BAG</p>
            <h1>Shopping cart</h1>
            <p className="cart-intro">{itemCount ? `${itemCount} ${itemCount === 1 ? "item" : "items"} ready for you` : "Review your picks before you check out."}</p>
          </div>
          {items.length > 0 && (
            <button className="cart-clear" type="button" onClick={() => dispatch(clearCart())}>Clear cart</button>
          )}
        </div>

        {items.length === 0 ? (
          <section className="cart-empty">
            <div className="cart-empty-icon" aria-hidden="true">⌑</div>
            <h2>Your cart is waiting</h2>
            <p>Explore the collection and find something you’ll love.</p>
            <Link className="cart-primary-button" to="/shop">Continue shopping <span aria-hidden="true">→</span></Link>
          </section>
        ) : (
          <div className="cart-layout">
            <section className="cart-list" aria-label="Items in your cart">
              <div className="cart-list-label">ITEMS <span>{items.length}</span></div>
              {items.map((item) => {
                const id = getProductId(item);
                const quantity = Math.max(1, Number(item.quantity) || 1);
                const image = item.image || item.imageUrl;
                return (
                  <article className="cart-item" key={id}>
                    <div className="cart-item-image-wrap">
                      {image ? <img src={image} alt={item.name || "Product"} className="cart-item-image" /> : <div className="cart-image-fallback" aria-hidden="true">O</div>}
                    </div>
                    <div className="cart-item-main">
                      <div className="cart-item-copy">
                        <div>
                          <h2>{item.name || "Orvexa product"}</h2>
                          <p className="cart-item-caption">A thoughtful pick from Orvexa</p>
                        </div>
                        <p className="cart-item-price">{formatCurrency(item.price)}</p>
                      </div>
                      <div className="cart-item-actions">
                        <div className="quantity-control" aria-label={`Quantity for ${item.name || "product"}`}>
                          <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => dispatch(updateQuantity({ productId: id, quantity: quantity - 1 }))}>−</button>
                          <span aria-live="polite">{quantity}</span>
                          <button type="button" aria-label="Increase quantity" onClick={() => dispatch(updateQuantity({ productId: id, quantity: quantity + 1 }))}>+</button>
                        </div>
                        <button className="cart-remove" type="button" onClick={() => dispatch(removeFromCart(id))}>Remove</button>
                      </div>
                    </div>
                    <p className="cart-line-total">{formatCurrency((Number(item.price) || 0) * quantity)}</p>
                  </article>
                );
              })}
              <Link to="/shop" className="cart-continue">← Continue shopping</Link>
            </section>

            <aside className="cart-summary" aria-label="Order summary">
              <h2>Order summary</h2>
              <div className="cart-summary-row"><span>Subtotal · {itemCount} {itemCount === 1 ? "item" : "items"}</span><strong>{formatCurrency(subtotal)}</strong></div>
              <div className="cart-summary-row"><span>Shipping</span><span className="cart-shipping">Calculated at checkout</span></div>
              <div className="cart-summary-total"><span>Estimated total</span><strong>{formatCurrency(subtotal)}</strong></div>
              <Link className="cart-primary-button cart-checkout" to="/checkout">Checkout <span aria-hidden="true">→</span></Link>
              <p className="cart-checkout-note">Payment integration coming soon</p>
              <div className="cart-trust"><span aria-hidden="true">✓</span> Carefully packed, delivered with care</div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
};

export default Cart;
