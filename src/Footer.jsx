import React from "react";
import {
  BsGeoAltFill,
  BsTelephoneFill,
  BsEnvelopeFill,
  BsHeart,
} from "react-icons/bs";
import {
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcAmex,
  FaCcDiscover,
  FaCreditCard,
} from "react-icons/fa";

function Footer() {
  return (
    <>
      <footer className="main-footer py-5 text-white">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <h5 className="footer-title fw-bold text-uppercase mb-3">
                ABOUT US
              </h5>
              <p className=" small mb-3">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
                eiusmod tempor incididunt ut.
              </p>
              <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                <li className="d-flex align-items-center gap-2 small">
                  <BsGeoAltFill className="text-danger flex-shrink-0" />
                  <span className="footer-link-item">1734 Stonecoal Road</span>
                </li>
                <li className="d-flex align-items-center gap-2 small">
                  <BsTelephoneFill className="text-danger flex-shrink-0" />
                  <span className="footer-link-item">+021-95-51-84</span>
                </li>
                <li className="d-flex align-items-center gap-2 small">
                  <BsEnvelopeFill className="text-danger flex-shrink-0" />
                  <span className="footer-link-item">email@email.com</span>
                </li>
              </ul>
            </div>
            <div className="col-md-2">
              <h5 className="footer-title fw-bold text-uppercase mb-3">
                CATEGORIES
              </h5>
              <ul className="footer-links list-unstyled d-flex flex-column gap-2 mb-0">
                <li>
                  <a href="#" className="footer-link-item">
                    Hot deals
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link-item">
                    Laptops
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link-item">
                    Smartphones
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link-item">
                    Cameras
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link-item">
                    Accessories
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-md-2">
              <h5 className="footer-title fw-bold text-uppercase mb-3">
                INFORMATION
              </h5>
              <ul className="footer-links list-unstyled d-flex flex-column gap-2 mb-0">
                <li>
                  <a href="#" className="footer-link-item">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link-item">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link-item">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link-item">
                    Orders and Returns
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link-item">
                    Terms & Conditions
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-md-4">
              <h5 className="footer-title fw-bold text-uppercase mb-3">
                SERVICE
              </h5>
              <ul className="footer-links list-unstyled d-flex flex-column gap-2 mb-0">
                <li>
                  <a href="#" className="footer-link-item">
                    My Account
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link-item">
                    View Cart
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link-item">
                    Wishlist
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link-item">
                    Track My Order
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link-item">
                    Help
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
      <footer className="py-5 text-center copyright-row">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="d-flex justify-content-center align-items-center gap-2 mb-4 fs-2">
                <FaCcVisa className="payment-icon" />
                <FaCreditCard className="payment-icon" />
                <FaCcPaypal className="payment-icon" />
                <FaCcMastercard className="payment-icon" />
                <FaCcDiscover className="payment-icon" />
                <FaCcAmex className="payment-icon" />
              </div>
              <p className="mb-0 small text-white">
                Copyright ©2026 All rights reserved | This template is made with{" "}
                <BsHeart className="mx-1" /> by{" "}
                <a href="#" className="footer-link-item text-decoration-none">
                  Colorlib
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
