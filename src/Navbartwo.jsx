import React, { useState, useEffect, useRef } from "react";
import {
  BsHeart,
  BsCart3,
  BsTrash,
  BsArrowRightCircle,
  BsList,
  BsX,
} from "react-icons/bs";

function Navbartwo() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  const navLinks = [
    "Home",
    "Hot Deals",
    "Categories",
    "Laptops",
    "Smartphones",
    "Cameras",
    "Accessories",
  ];

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const cartRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setIsCartOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <nav className="main-navbar py-4">
        <div className="container">
          <div className="row align-items-center justify-content-between g-3">
            <div className="col-12 col-lg-auto text-center text-lg-start mt-4">
              <a href="#home" className="logo-text text-decoration-none">
                Electro<span className="dot-red">.</span>
              </a>
            </div>
            <div className="col-12 col-lg-6 mt-4">
              <form className="search-bar-container d-flex align-items-center">
                <select className="search-select border-0 px-3 py-2">
                  <option value="all">All Categories</option>
                  <option value="cat1">Category 01</option>
                  <option value="cat2">Category 02</option>
                </select>
                <input
                  type="text"
                  className="search-input border-0 px-3 py-2 w-100"
                  placeholder="Search here"
                />
                <button
                  type="submit"
                  className="search-btn border-0 px-4 py-2 text-white fw-bold"
                >
                  Search
                </button>
              </form>
            </div>
            <div className="col-12 col-lg-auto mt-4">
              <div className="d-flex align-items-center justify-content-center justify-content-md-end gap-4">
                <a
                  href="#wishlist"
                  className="nav-action-item text-decoration-none text-center"
                >
                  <div className="icon-wrapper position-relative d-inline-block">
                    <BsHeart className="fs-4 text-white" />
                    <span className="badge-count position-absolute top-0 start-100 translate-middle badge rounded-circle">
                      2
                    </span>
                  </div>
                  <div className="action-text text-white">Your Wishlist</div>
                </a>
                <div className="position-relative" ref={cartRef}>
                  <div
                    className="nav-action-item text-center cursor-pointer"
                    onClick={toggleCart}
                  >
                    <div className="icon-wrapper position-relative d-inline-block">
                      <BsCart3 className="fs-4 text-white" />
                      <span className="badge-count position-absolute top-0 start-100 translate-middle badge rounded-circle">
                        0
                      </span>
                    </div>
                    <div className="action-text text-white">Your Cart</div>
                  </div>

                  {isCartOpen && (
                    <div className="cart-dropdown position-absolute end-0 mt-3 p-3 bg-white shadow-lg rounded-1">
                      <div
                        id="cart-products-list"
                        className="cart-products-container d-flex flex-column align-items-center justify-content-center py-4"
                      >
                        <BsTrash className="empty-cart-icon mb-2" />
                        <span className="empty-cart-text">
                          Your cart is currently empty
                        </span>
                      </div>
                      <div className="cart-summary border-top pt-3 mt-2">
                        <div className="d-flex justify-content-between align-items-center mb-1 text-muted fs-7">
                          <span>0 Item(s) selected</span>
                        </div>
                        <div className="d-flex justify-content-between align-items-center fw-bold mb-3">
                          <span>SUBTOTAL:</span>
                          <span className="text-danger">$0.00</span>
                        </div>

                        <div className="cart-buttons d-flex gap-2">
                          <a
                            href="#cart"
                            className="btn btn-dark-custom w-50 fw-bold text-decoration-none text-center py-2"
                          >
                            View Cart
                          </a>
                          <a
                            href="#checkout"
                            className="btn btn-red-custom w-50 fw-bold text-decoration-none text-center py-2 d-flex align-items-center justify-content-center gap-2"
                          >
                            Checkout <BsArrowRightCircle />
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <div
                  className="nav-action-item text-center cursor-pointer d-lg-none"
                  onClick={toggleMenu}
                >
                  <div className="icon-wrapper position-relative d-inline-block">
                    <BsList className="fs-3 text-white" />
                  </div>
                  <div className="action-text text-white">Menu</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={`mobile-offcanvas ${isMenuOpen ? "show" : ""}`}>
          <div className="offcanvas-header p-3 d-flex justify-content-end">
            <BsX
              className="fs-1 text-white cursor-pointer"
              onClick={toggleMenu}
            />
          </div>
          <div className="offcanvas-body px-4 py-2">
            <ul className="list-unstyled d-flex flex-column gap-3">
              {navLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className={`offcanvas-link text-decoration-none d-inline-block position-relative pb-1 ${
                      activeLink === link ? "active" : ""
                    }`}
                    onClick={() => {
                      setActiveLink(link);
                    }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {isMenuOpen && (
          <div className="offcanvas-overlay" onClick={toggleMenu}></div>
        )}
      </nav>
    </>
  );
}

export default Navbartwo;
