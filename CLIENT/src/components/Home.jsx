

import { Link } from "react-router-dom";
import "../style/home.css";
import si from "../Icons/s.svg";
import cart from "../Icons/cart.svg";
import log from "../Icons/login.svg";
import option from "../Icons/option.svg";

export default function Home() {
  return (
    <>
      {/* Top Navbar */}
      <nav
        id="top-navbar"
        className="navbar navbar-expand-lg navbar-dark bg-success shadow-lg py-3"
      >
        <div className="container-fluid px-4">
          <a
            id="brand-logo"
            className="navbar-brand fw-bold text-uppercase px-3 py-2 rounded shadow-sm"
            href="#"
            style={{ backgroundColor: "white", color: "#28a745" }}
          >
            Mr.Green
          </a>

          {/* Hamburger for top menu */}
          <button
            id="top-hamburger"
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarContent">
            {/* Search Bar */}
            <form
              id="search-form"
              className="d-flex mx-auto my-2 my-lg-0"
              style={{ maxWidth: "700px", width: "100%" }}
            >
              <input
                id="search-input"
                className="form-control rounded-pill shadow-sm border-2 border-success px-4"
                type="search"
                placeholder="Search products..."
                aria-label="Search"
              />

              <button
                id="search-btn"
                className="btn bg-white rounded-pill d-flex align-items-center justify-content-center shadow px-3"
                type="submit"
              >
                <img src={si} alt="search" width="25" />
              </button>
            </form>

            {/* Right Menu */}
            <ul
              id="right-menu"
              className="navbar-nav ms-auto mt-3 mt-lg-0 mb-2 mb-lg-0 text-center"
            >
              <li className="nav-item me-lg-3 mb-2 mb-lg-0">
                <Link
                  to={"/cart"}
                  id="cart-btn"
                  className="btn btn-light rounded-pill px-3 w-100 w-lg-auto fw-bold"
                >
                  <img src={cart} width="30px" alt="" />
                  Cart
                </Link>
              </li>

              <li className="nav-item me-lg-3 mb-2 mb-lg-0">
                <Link
                  to={"/signup"}
                  id="login-btn"
                  className="btn btn-light rounded-pill px-3 w-100 w-lg-auto fw-bold"
                >
                  <img src={log} alt="" width="30px" />
                  Login
                </Link>
              </li>

              <li className="nav-item dropdown">
                <a
                  id="options-dropdown"
                  className="nav-link dropdown-toggle text-white fw-bold"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <img src={option} width="25px" alt="" />
                </a>
                <ul className="dropdown-menu dropdown-menu-end shadow">
                  <li>
                    <Link className="dropdown-item" to={"/feedback"}>
                      Feedback
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to={"/help"}>
                      Help
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to={"/customerservice"}>
                      Customer Service
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Bottom Category Navbar - Inline Scrollable */}
      <nav
        id="category-navbar-main"
        className="navbar navbar-light bg-light shadow-sm border-top"
        style={{ position: "sticky", top: "-1px", zIndex: 1 }}
      >
        <div className="container-fluid px-0" id="bottom-nav">
          <ul id="category-menu" className="fw-semibold mb-0 px-2">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                All
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/mobiles">
                Mobiles
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/watches">
                Watches
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/perfumes">
                Perfumes
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/earbuds">
                EarBuds
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/shirts">
                Shirts
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/shoes">
                Shoes
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}
