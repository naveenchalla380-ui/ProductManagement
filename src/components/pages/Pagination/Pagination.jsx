import React from "react";
import "./Pagination.css";

const Pagination = ({ current = 1, total = 1, onChange }) => {
  const pages = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <div className="pg-wrap">
      <button className="pg-btn" onClick={() => onChange(Math.max(1, current - 1))} disabled={current === 1}>Previous</button>

      <div className="pg-pages">
        {pages.map((p) => (
          <button
            key={p}
            className={`pg-page ${p === current ? "active" : ""}`}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        ))}
      </div>

      <button className="pg-btn" onClick={() => onChange(Math.min(total, current + 1))} disabled={current === total}>Next</button>
    </div>
  );
};

export default Pagination;
