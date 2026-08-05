import React from "react";
import {
  BsTelephoneFill,
  BsEnvelope,
  BsGeoAltFill,
  BsCurrencyDollar,
  BsPerson,
} from "react-icons/bs";

function Navbarone() {
  return (
    <>
      <nav className="top-navbar bg-dark py-2 border-bottom border-secondary">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2">
          <div className="d-flex flex-column flex-md-row gap-3">
            <a
              href="tel:+021-95-51-84"
              className="top-nav-link d-flex align-items-center gap-2 text-decoration-none"
            >
              <BsTelephoneFill className="icon-red" />
              <span>+021-95-51-84</span>
            </a>

            <a
              href="mailto:email@email.com"
              className="top-nav-link d-flex align-items-center gap-2 text-decoration-none"
            >
              <BsEnvelope className="icon-red" />
              <span>email@email.com</span>
            </a>

            <div className="top-nav-link d-flex align-items-center gap-2">
              <BsGeoAltFill className="icon-red" />
              <span>1734 Stonecoal Road</span>
            </div>
          </div>
          <div className="d-flex flex-column flex-md-row gap-3">
            <div className="top-nav-link d-flex align-items-center gap-1 cursor-pointer">
              <BsCurrencyDollar className="icon-red" />
              <span>USD</span>
            </div>

            <a
              href="#account"
              className="top-nav-link d-flex align-items-center gap-2 text-decoration-none"
            >
              <BsPerson className="icon-red" />
              <span>My Account</span>
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbarone;
