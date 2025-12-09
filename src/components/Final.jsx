import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";

export default function Final() {
  const { cartItems, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  if (cartItems.length === 0)
    return (
      <p
        style={{
          textAlign: "center",
          marginTop: "40px",
          fontSize: "18px",
          color: "#555",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        }}
      >
        No products added yet.
      </p>
    );

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px 15px",
        background: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 99%, #fad0c4 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          width: "100%",
          padding: "30px 20px 40px",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          backgroundColor: "#fff",
          borderRadius: "12px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            color: "#ff4f70",
            textAlign: "center",
            marginBottom: "10px",
            fontWeight: "700",
            fontSize: "28px",
          }}
        >
          Final Selected Products
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#888",
            marginBottom: "25px",
            fontSize: "16px",
            fontStyle: "italic",
          }}
        >
          Click the button below to return to Home.
        </p>

        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <button
            onClick={() => navigate("/")}
            style={{
              backgroundColor: "#ff4f70",
              color: "#fff",
              border: "none",
              borderRadius: "30px",
              padding: "12px 25px",
              cursor: "pointer",
              fontWeight: "700",
              fontSize: "16px",
              transition: "background-color 0.3s ease",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#e04366")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#ff4f70")}
          >
            Go to Home
          </button>
        </div>

        <ul
          style={{
            listStyleType: "none",
            padding: 0,
            margin: 0,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "25px",
          }}
        >
          {cartItems.map((product) => (
            <li
              key={product.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <h3
                style={{
                  fontSize: "18px",
                  marginBottom: "10px",
                  textAlign: "center",
                  minHeight: "50px",
                }}
              >
                {product.name}
              </h3>

              {product.image_link && (
                <img
                  src={product.image_link}
                  alt={product.name}
                  width="120"
                  style={{ borderRadius: "8px", marginBottom: "15px" }}
                />
              )}

              <p
                style={{
                  fontWeight: "600",
                  fontSize: "16px",
                  marginBottom: "20px",
                  color: "#ff4f70",
                }}
              >
                Price: {product.price_sign || "$"}
                {product.price}
              </p>

              <button
                onClick={() => removeFromCart(product.id)}
                style={{
                  backgroundColor: "#ff4f70",
                  color: "#fff",
                  border: "none",
                  borderRadius: "25px",
                  padding: "10px 20px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "15px",
                  transition: "background-color 0.3s ease",
                  width: "100%",
                  maxWidth: "160px",
                }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = "#e04366")}
                onMouseLeave={(e) => (e.target.style.backgroundColor = "#ff4f70")}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
