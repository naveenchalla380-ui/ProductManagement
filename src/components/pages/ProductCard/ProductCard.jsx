import React from "react";
import { Edit2 } from "lucide-react";
import "./ProductCard.css";

const ProductCard = ({ product, onEdit }) => {
  const { name, price, category, stock, description } = product;
  const stockClass = stock > 20 ? "high" : stock > 10 ? "medium" : "low";

  return (
    <div className="pc-card">
      <div className="pc-head">
        <h3>{name}</h3>
        <button className="pc-edit" onClick={onEdit} title="Edit">
          <Edit2 />
        </button>
      </div>
      <div className="pc-body">
        <p className="pc-price">₹{price}</p>
        <p className="pc-meta"><strong>Category:</strong> {category}</p>
        <p className="pc-meta">
          <strong>Stock:</strong>{" "}
          <span className={`badge ${stockClass}`}>{stock} units</span>
        </p>
        {description && <p className="pc-desc">{description}</p>}
      </div>
    </div>
  );
};

export default ProductCard;
