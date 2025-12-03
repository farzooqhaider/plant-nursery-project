import React from "react";
import { Link } from "react-router-dom";
import "../Home.css"; // your CSS file

export default function Home() {
  return (
    <div className="home-container">
      <div className="overlay">
        <h1 className="title">GreenLeaf Nursery</h1>

        <p className="subtitle">
          Bringing nature closer to your home — explore our beautiful collection of houseplants.
        </p>

        {/* ✅ Get Started Button */}
        <Link to="/products">
          <button className="get-started-btn">Get Started</button>
        </Link>
      </div>
    </div>
  );
}

