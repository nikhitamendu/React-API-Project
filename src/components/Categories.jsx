import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Categories() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    fetch("https://makeup-api.herokuapp.com/api/v1/products.json")
      .then((res) => res.json())
      .then((data) => {
        const unique = [...new Set(data.map((item) => item.category))];
        setCategories(unique.filter((c) => c !== null));
      })
      .catch(() => alert("Failed to load categories"));
  }, []);

  const goToBrands = () => {
    if (!selectedCategory) {
      alert("Please select a category");
      return;
    }
    navigate("/brands", { state: { category: selectedCategory } });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        // Background image styles
        backgroundImage:
          "url('https://t4.ftcdn.net/jpg/01/24/86/35/360_F_124863579_IFn4aOOsedvSCmJpypm8ld0qT6tjL9fT.jpg')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center center",
        backgroundAttachment: "fixed", // this makes it fixed (no scroll)
        padding: "20px",
      }}
    >
      {/* Container with some translucent background for readability */}
      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          padding: "30px 40px",
          borderRadius: "15px",
          boxShadow: "0 4px 25px rgba(0,0,0,0.3)",
          maxWidth: "400px",
          width: "100%",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "25px", color: "#ff4f70" }}>
          Select Category
        </h2>

        <select
          aria-label="Select category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            outline: "none",
            marginBottom: "25px",
            transition: "border-color 0.3s ease",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#ff4f70")}
          onBlur={(e) => (e.target.style.borderColor = "#ccc")}
        >
          <option value="">Choose Category</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <button
          onClick={goToBrands}
          style={{
            width: "100%",
            padding: "14px",
            backgroundColor: "#ff4f70",
            color: "white",
            fontSize: "16px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#e04366")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#ff4f70")}
        >
          Next
        </button>
      </div>
    </div>
  );
}
