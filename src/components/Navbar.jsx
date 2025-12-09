import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary px-4">
      <div className="container-fluid ">

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
          <ul className="navbar-nav gap-5">

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/categories">
                Categories
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/brands">
                Brands
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/cosmetics">
                Cosmetics
              </Link>
            </li>

            {/* CART ICON */}
            <li className="nav-item">
              <Link className="nav-link" to="/final">
                <i className="fa-solid fa-basket-shopping fa-lg"></i>
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}
