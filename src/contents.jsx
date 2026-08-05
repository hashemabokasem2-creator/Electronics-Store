import React from "react";
import { BsEnvelopeFill } from "react-icons/bs";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaPinterestP,
} from "react-icons/fa";

function Contents() {
  return (
    <>
      <section className="newsletter-section py-5 bg-light border-top border-bottom">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-md-8 col-lg-6">
              <h4 className="mb-4">
                Sign Up for the <span className="fw-bold">NEWSLETTER</span>
              </h4>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="newsletter-form d-flex mb-4"
              >
                <input
                  type="email"
                  className="form-control newsletter-input"
                  placeholder="Enter Your Email"
                  required
                />
                <button
                  type="submit"
                  className="btn newsletter-btn d-flex align-items-center justify-content-center gap-2"
                >
                  <BsEnvelopeFill />
                  <span>Subscribe</span>
                </button>
              </form>
              <div className="d-flex justify-content-center gap-2">
                <a
                  href="#"
                  className="social-icon-link d-flex align-items-center justify-content-center"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="#"
                  className="social-icon-link d-flex align-items-center justify-content-center"
                >
                  <FaTwitter />
                </a>
                <a
                  href="#"
                  className="social-icon-link d-flex align-items-center justify-content-center"
                >
                  <FaInstagram />
                </a>
                <a
                  href="#"
                  className="social-icon-link d-flex align-items-center justify-content-center"
                >
                  <FaPinterestP />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contents;
