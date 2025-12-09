import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Brands() {
  const location = useLocation();
  const navigate = useNavigate();
  const { category } = location.state || {};

  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [loading, setLoading] = useState(true);

  // Track window width for responsive styles
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    if (!category) {
      navigate("/categories");
      return;
    }

    fetch("https://makeup-api.herokuapp.com/api/v1/products.json")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter((item) => item.category === category);
        const uniqueBrands = [...new Set(filtered.map((item) => item.brand))];
        setBrands(uniqueBrands.filter((b) => b !== null));
        setLoading(false);
      })
      .catch(() => {
        alert("Failed to load brands");
        setLoading(false);
      });
  }, [category, navigate]);

  // Update window width on resize
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNext = () => {
    if (!selectedBrand) {
      alert("Please select a brand");
      return;
    }

    navigate("/cosmetics", {
      state: { category, brand: selectedBrand },
    });
  };

  if (loading)
    return (
      <p style={{ textAlign: "center", marginTop: "40px", color: "#fff" }}>
        Loading...
      </p>
    );

  // Responsive font sizes and padding
  const isMobile = windowWidth < 600;

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        background: "linear-gradient(135deg, #ff4f70, #4f46e5)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: isMobile ? "15px" : "20px",
        boxSizing: "border-box",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: "#fff",
      }}
    >
      <h2
        style={{
          marginBottom: isMobile ? "20px" : "30px",
          fontSize: isMobile ? "1.5rem" : "2rem",
          textAlign: "center",
        }}
      >
        Choose a Brand for{" "}
        <span style={{ fontWeight: "bold", textTransform: "capitalize" }}>
          {category}
        </span>
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "repeat(auto-fit, minmax(120px, 1fr))" : "repeat(auto-fit, minmax(140px, 1fr))",
          gap: isMobile ? "15px" : "20px",
          width: "100%",
          maxWidth: "700px",
        }}
      >
        {brands.map((brand) => (
          <div
            key={brand}
            onClick={() => setSelectedBrand(brand)}
            style={{
              padding: isMobile ? "15px 8px" : "20px 10px",
              borderRadius: "12px",
              border:
                selectedBrand === brand
                  ? "3px solid #4f46e5"
                  : "2px solid #e5e7eb",
              background: selectedBrand === brand ? "#eef2ff" : "#fff",
              color: selectedBrand === brand ? "#4f46e5" : "#111",
              cursor: "pointer",
              transition: "transform 0.3s ease",
              fontWeight: "bold",
              textTransform: "uppercase",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              textAlign: "center",
              userSelect: "none",
              fontSize: isMobile ? "0.85rem" : "1rem",
            }}
            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            {brand}
          </div>
        ))}
      </div>

      <button
        onClick={handleNext}
        style={{
          marginTop: isMobile ? "30px" : "40px",
          padding: isMobile ? "12px 20px" : "14px 30px",
          background: "#4f46e5",
          color: "white",
          border: "none",
          borderRadius: "12px",
          fontSize: isMobile ? "1rem" : "1.1rem",
          cursor: "pointer",
          transition: "background-color 0.3s ease",
          maxWidth: "200px",
          width: "100%",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#4338ca")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#4f46e5")}
      >
        Next
      </button>
    </div>
  );
}
