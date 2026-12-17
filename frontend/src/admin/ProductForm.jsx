import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { request } from "./api";

const ProductForm = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [product, setProduct] = useState({ name: "", description: "", price: "", category: "", stock: "" });
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(Boolean(id));
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return undefined;
    let active = true;
    request(`/api/products/${id}`, user.token).then((data) => {
      if (active) setProduct({
        name: data.name || "",
        description: data.description || "",
        price: data.price ?? "",
        category: data.category || "",
        stock: data.stock ?? "",
      });
    }).catch((loadError) => {
      if (active) setError(loadError.message || "Unable to load product.");
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [id, user.token]);

  const update = (event) => {
    setProduct((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    const formData = new FormData();
    Object.entries(product).forEach(([key, value]) => formData.append(key, value));
    if (image) formData.append("image", image);
    try {
      await request(id ? `/api/products/${id}` : "/api/products", user.token, {
        method: id ? "PUT" : "POST",
        body: formData,
      });
      navigate("/admin/products");
    } catch (saveError) {
      setError(saveError.message || "Unable to save product.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="admin-empty">Loading product…</p>;

  return (
    <section>
      <div className="admin-title"><span>CATALOG MANAGEMENT</span><h2>{id ? "Edit product" : "Add product"}</h2></div>
      {error && <p className="admin-error" role="alert">{error}</p>}
      <form className="admin-card admin-form" onSubmit={submit}>
        <label>Product name<input name="name" value={product.name} onChange={update} required /></label>
        <label>Category<input name="category" value={product.category} onChange={update} required /></label>
        <label>Price (INR)<input name="price" type="number" min="0" step="0.01" value={product.price} onChange={update} required /></label>
        <label>Stock<input name="stock" type="number" min="0" step="1" value={product.stock} onChange={update} required /></label>
        <label className="admin-wide">Description<textarea name="description" rows="5" value={product.description} onChange={update} required /></label>
        <label className="admin-wide">Product image<input type="file" accept="image/*" onChange={(event) => setImage(event.target.files?.[0] || null)} /></label>
        <div className="admin-form-actions">
          <Link to="/admin/products">Cancel</Link>
          <button className="admin-button" type="submit" disabled={saving}>{saving ? "Saving…" : id ? "Save changes" : "Create product"}</button>
        </div>
      </form>
    </section>
  );
};

export default ProductForm;
