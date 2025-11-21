import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductManagement from "./components/pages/ProductManagement/productManagement";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductManagement />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
