import React, { useEffect, useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Cosmetics() {
  const location = useLocation();
  const navigate = useNavigate();
  const { category, brand } = location.state || {};

  const { addToCart } = useContext(CartContext);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Toast message state: 
  // now it's an object with message and a flag to show the "Go to Cart" button
  const [toast, setToast] = useState({ message: "", showGoToCart: false });

  useEffect(() => {
    if (!category || !brand) {
      navigate("/categories");
      return;
    }

    let cancelled = false;
    fetch("https://makeup-api.herokuapp.com/api/v1/products.json")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const filteredProducts = data.filter(
          (item) => item.category === category && item.brand === brand
        );
        setProducts(filteredProducts);
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setError("Failed to load products");
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [category, brand, navigate]);

  if (loading)
    return <p className="text-center mt-4">Loading products...</p>;
  if (error)
    return (
      <p className="text-center mt-4 text-danger" style={{ fontWeight: 600 }}>
        {error}
      </p>
    );

  if (products.length === 0)
    return (
      <p className="text-center mt-4">
        No products found for <b>{category}</b> - <b>{brand}</b>
      </p>
    );

  // Open modal with product
  const openModal = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
  };

  // Add to cart then show toast with Go to Cart button
  const handleAddToCart = (product) => {
    addToCart(product);
    setToast({ message: "Product added to bag!", showGoToCart: true });

    // Auto-hide toast after 5 seconds (optional)
    setTimeout(() => setToast({ message: "", showGoToCart: false }), 5000);
    closeModal();
  };

  // Navigate to final cart page
  const goToCart = () => {
    navigate("/final");
  };

  return (
    <div
      className="container my-4"
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1350&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        paddingTop: 40,
        paddingBottom: 40,
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Overlay to lighten background for readability */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(255, 255, 255, 0.85)",
          zIndex: 0,
        }}
      />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Toast message */}
        {toast.message && (
          <div
            className="alert alert-success position-fixed d-flex align-items-center justify-content-between"
            style={{
              top: 16,
              right: 16,
              zIndex: 1100,
              minWidth: 220,
              boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
            }}
          >
            <span>{toast.message}</span>
            {toast.showGoToCart && (
              <button
                onClick={goToCart}
                className="btn btn-sm btn-outline-light ms-3"
                style={{ color: "#4f46e5", fontWeight: "bold" }}
              >
                Go to Cart
              </button>
            )}
          </div>
        )}

        <h2 className="text-center mb-4" style={{ color: "#ff4f70" }}>
          Products for {category} - {brand}
        </h2>

        <div className="row g-3">
          {products.map((product) => (
            <div key={product.id} className="col-12 col-sm-6 col-md-4">
              <div
                className="card h-100"
                style={{ borderRadius: 12, overflow: "hidden" }}
              >
                <div
                  style={{
                    height: 200,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#fafafa",
                  }}
                >
                  {product.image_link ? (
                    <img
                      src={product.image_link}
                      alt={product.name}
                      style={{
                        maxHeight: "100%",
                        maxWidth: "100%",
                        objectFit: "contain",
                        cursor: "pointer",
                      }}
                      onClick={() => openModal(product)}
                      role="button"
                    />
                  ) : (
                    <div style={{ color: "#999" }}>No Image</div>
                  )}
                </div>

                <div className="card-body d-flex flex-column">
                  <h5
                    className="card-title"
                    style={{ fontSize: 16, minHeight: 48 }}
                  >
                    {product.name}
                  </h5>

                  <p className="card-text text-muted" style={{ flex: 1 }}>
                    {product.description
                      ? product.description.slice(0, 90) +
                        (product.description.length > 90 ? "..." : "")
                      : "No description available"}
                  </p>

                  <button
                    className="btn btn-sm btn-primary mt-auto"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Bag
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {showModal && selectedProduct && (
          <Modal
            product={selectedProduct}
            onClose={closeModal}
            addToCart={addToCart}
            setToastMessage={(msg) => setToast({ message: msg, showGoToCart: true })}
          />
        )}

        {/* small inline styles for modal/backdrop */}
        <style>{`
          /* modal backdrop fade */
          .modal-backdrop {
            animation: fadeIn .16s ease;
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}</style>
      </div>
    </div>
  );
}

// Modal Component remains same except the setToastMessage usage is updated similarly
const Modal = ({ product, onClose, addToCart, setToastMessage }) => {
  if (!product) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="modal-backdrop"
      style={styles.modalBackdrop}
      onClick={onClose}
    >
      <div
        className="modal-content-custom"
        style={styles.modalContent}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          <div style={{ flex: "0 0 160px" }}>
            {product.image_link ? (
              <img
                src={product.image_link}
                alt={product.name}
                style={{ width: "160px", borderRadius: 8 }}
              />
            ) : (
              <div style={styles.noImage}>No Image</div>
            )}
          </div>

          <div style={{ flex: 1 }}>
            <h4 style={{ marginTop: 0 }}>{product.name}</h4>
            <p style={{ color: "#666" }}>
              {product.description || "No description available."}
            </p>

            <p>
              <strong>Brand:</strong> {product.brand || "Unknown"}
            </p>
            <p>
              <strong>Category:</strong> {product.category || "Unknown"}
            </p>
            <p>
              <strong>Price:</strong> {product.price_sign || "$"}
              {product.price || "0.00"}
            </p>

            <div
              style={{
                marginTop: 12,
                display: "flex",
                gap: 8,
                flexWrap: "wrap",
              }}
            >
              <button
                className="btn btn-primary"
                onClick={() => {
                  addToCart(product);
                  setToastMessage("Product added to bag!");
                  setTimeout(() => setToastMessage(""), 1500);
                  onClose();
                }}
              >
                Add to Bag
              </button>

              <button className="btn btn-link text-danger" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  modalBackdrop: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    zIndex: 1050,
  },
  modalContent: {
    background: "#fff",
    borderRadius: 10,
    padding: 18,
    maxWidth: 820,
    width: "100%",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    maxHeight: "90vh",
    overflowY: "auto",
  },
  noImage: {
    width: 160,
    height: 160,
    borderRadius: 8,
    background: "#eee",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#999",
  },
};
