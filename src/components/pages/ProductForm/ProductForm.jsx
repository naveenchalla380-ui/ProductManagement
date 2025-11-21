import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import "./ProductForm.css";

const ProductForm = ({ initial = null, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initial) {
      setFormData({
        name: initial.name || "",
        price: initial.price ?? "",
        category: initial.category || "",
        stock: initial.stock ?? "",
        description: initial.description || "",
      });
      setErrors({});
    }
  }, [initial]);

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = "Name is required";
    if (!formData.price || Number(formData.price) <= 0) e.price = "Price must be > 0";
    if (!formData.category.trim()) e.category = "Category is required";
    if (formData.stock !== "" && Number(formData.stock) < 0) e.stock = "Stock cannot be negative";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <div className="pf-overlay">
      <div className="pf-modal">
        <div className="pf-head">
          <h2>{initial ? "Edit Product" : "Add New Product"}</h2>
          <button className="pf-close" onClick={onCancel}><X /></button>
        </div>

        <form className="pf-form" onSubmit={submit}>
          <div className="pf-row">
            <label>Name *</label>
            <input name="name" value={formData.name} onChange={handleChange} />
            {errors.name && <small className="pf-error">{errors.name}</small>}
          </div>

          <div className="pf-row">
            <label>Price *</label>
            <input name="price" type="number" step="0.01" value={formData.price} onChange={handleChange} />
            {errors.price && <small className="pf-error">{errors.price}</small>}
          </div>

          <div className="pf-row">
            <label>Category *</label>
            <input name="category" value={formData.category} onChange={handleChange} />
            {errors.category && <small className="pf-error">{errors.category}</small>}
          </div>

          <div className="pf-row">
            <label>Stock</label>
            <input name="stock" type="number" value={formData.stock} onChange={handleChange} />
            {errors.stock && <small className="pf-error">{errors.stock}</small>}
          </div>

          <div className="pf-row">
            <label>Description</label>
            <textarea name="description" rows="3" value={formData.description} onChange={handleChange} />
          </div>

          <div className="pf-actions">
            <button type="submit" className="pf-submit">{initial ? "Update" : "Add"} Product</button>
            <button type="button" className="pf-cancel" onClick={onCancel}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
