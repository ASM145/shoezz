import React from "react";
import { useNavigate } from "react-router-dom";
import "./ErrorPage.css";

const ErrorPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="error-root">
      {/* Floating shapes */}
      <div className="bg-shape shape-one"></div>
      <div className="bg-shape shape-two"></div>

      {/* Vector image */}
      <div className="vector-wrapper">
        {/* Replace this SVG with your shoe vector */}
        <img src="https://png.pngtree.com/png-vector/20240304/ourmid/pngtree-green-high-shoes-png-image_11894668.png" alt=""></img>
      
      </div>

      {/* Text below image */}
      <div className="error-text">
        <h1>404</h1>
        <p>The page you’re looking for doesn’t exist.<br/>Let’s get you back on track.</p>
        <button onClick={() => navigate("/home")}>Go Home</button>
      </div>
    </div>
  );
};

export default ErrorPage;
