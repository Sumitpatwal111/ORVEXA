import { useCallback, useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { formatCurrency } from "../utils/currency";
import { asList, request } from "./api";

const AdminProducts = () => {
  const { user } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setProducts(asList(await request("/api/products", user.token), "products"));
    } catch (loadError) {
      setError(loadError.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  }, [user.token]);

  useEffect(() => { loadProducts(); }, [loadProducts]);

  const removeProduct = async (product) => {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    setError("");
    try {
      await request(`/api/products/${product._id}`, user.token, { method: "DELETE" });
      setProducts((current) => current.filter((item) => item._id !== product._id));
    } catch (deleteError) {
      setError(deleteError.message || "Unable to delete product.");
    }
  };

  const visibleProducts = products.filter((product) => (
    `${product.name || ""} ${product.category || ""}`.toLowerCase().includes(query.trim().toLowerCase())
  ));

  return (
    <section>
      <div className="admin-title admin-title-row">
        <div><span>CATALOG MANAGEMENT</span><h2>Products</h2></div>
        <Link className="admin-button" to="/admin/products/new">Add product</Link>
      </div>
      <div className="admin-toolbar">
        <input aria-label="Search products" placeholder="Search products" value={query} onChange={(event) => setQuery(event.target.value)} />
        <span>{visibleProducts.length} products</span>
      </div>
      {error && <p className="admin-error" role="alert">{error} <button type="button" onClick={loadProducts}>Reload</button></p>}
      {loading ? <p className="admin-empty" role="status">Loading products…</p> : visibleProducts.length ? (
        <div className="admin-table-scroll">
          <table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
            <tbody>{visibleProducts.map((product) => (
              <tr key={product._id}>
                <td>{product.name}</td><td>{product.category}</td><td>{formatCurrency(product.price)}</td><td>{product.stock}</td>
                <td className="admin-actions">
                  <Link to={`/admin/products/${product._id}/edit`}>Edit</Link>
                  <button type="button" onClick={() => removeProduct(product)}>Delete</button>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      ) : <p className="admin-empty">{products.length ? "No matching products." : "No products yet."}</p>}
    </section>
  );
};

export default AdminProducts;
