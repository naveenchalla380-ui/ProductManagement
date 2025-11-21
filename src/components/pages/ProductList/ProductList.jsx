import React from "react";
import ProductCard from "../ProductCard/ProductCard";
import { Edit2 } from "lucide-react";
import "./ProductList.css";

const ProductList = ({ viewMode = "list", products = [], onEdit }) => {
  if (viewMode === "list") {
    return (
      <div className="pl-table-wrap">
        <table className="pl-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td className="pl-name">{p.name}</td>
                <td>₹{p.price}</td>
                <td>{p.category}</td>
                <td>
                  <span className={`badge stock-${Math.sign(p.stock) >= 0 ? (p.stock > 20 ? "high" : p.stock > 10 ? "medium" : "low") : "low"}`}>
                    {p.stock}
                  </span>
                </td>
                <td className="pl-desc">{p.description}</td>
                <td>
                  <button className="pl-edit" onClick={() => onEdit(p)}>
                    <Edit2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="pl-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onEdit={() => onEdit(p)} />
      ))}
    </div>
  );
};

export default ProductList;
