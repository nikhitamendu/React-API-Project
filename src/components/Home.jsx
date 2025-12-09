import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const images = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80", // beauty shot 1
  "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80", // beauty shot 2
  "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80", // beauty shot 3
];

export default function Home() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        height: "90vh",
        background: "linear-gradient(135deg, #ffb3c6, #ff7b8a, #ff4f70)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        flexDirection: "column",
        padding: "20px",
      }}
    >
      {/* Image Slider */}
      <div
        style={{
          width: "100%",
          maxWidth: 600,
          height: 350,
          position: "relative",
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
          marginBottom: 30,
        }}
      >
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Beauty ${index + 1}`}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              position: "absolute",
              top: 0,
              left: 0,
              opacity: index === currentIndex ? 1 : 0,
              transition: "opacity 1s ease-in-out",
              borderRadius: 12,
            }}
          />
        ))}
      </div>

      {/* Heading */}
      <h1
        style={{
          color: "#fff",
          marginBottom: "20px",
          fontWeight: "700",
          fontSize: "2.5rem",
          textShadow: "2px 2px 6px rgba(0,0,0,0.3)",
          textAlign: "center",
        }}
      >
        Discover Your Beauty
      </h1>

      {/* Shop Now Button */}
      <button
        onClick={() => navigate("/categories")}
        style={{
          padding: "14px 36px",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          color: "#ff4f70",
          fontWeight: "bold",
          border: "none",
          borderRadius: "30px",
          fontSize: "20px",
          cursor: "pointer",
          boxShadow: "0 4px 12px rgba(255, 79, 112, 0.5)",
          transition: "all 0.1s ease",
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = "#ff4f70";
          e.target.style.color = "#fff";
          e.target.style.boxShadow = "0 6px 18px rgba(255, 79, 112, 0.8)";
          e.target.style.transform = "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = "rgba(255, 255, 255, 0.9)";
          e.target.style.color = "#ff4f70";
          e.target.style.boxShadow = "0 4px 12px rgba(255, 79, 112, 0.5)";
          e.target.style.transform = "scale(1)";
        }}
      >
        SHOP NOW
      </button>
    </div>
  );
}
