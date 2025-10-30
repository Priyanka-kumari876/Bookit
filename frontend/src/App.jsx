import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home/Home";
import Details from "./pages/Details/Details";
import Checkout from "./pages/Checkout/Checkout";
import Result from "./pages/Result/Result";

export default function App() {
  return (
    <>
           <header className="header shadow-header bg-white">
        <div className="container mx-auto flex justify-between items-center px-4 py-3">
          <Link className="logo text-blue-600 font-bold text-2xl" to="/">
            BookIt
          </Link>
          <nav>
            <Link
              className="text-gray-700 hover:text-blue-600 font-medium"
              to="/"
            >
              Home
            </Link>
          </nav>
        </div>
      </header>

      <main style={{ padding: "20px 0" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/experience/:id" element={<Details />} />
          <Route path="/checkout/:id" element={<Checkout />} />
          <Route path="/result" element={<Result />} />
        </Routes>
      </main>
    </>
  );
}
