import React, { useState } from "react";

function Navbarthree() {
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
  return (
    <>
      <nav className="sub-navbar border-bottom d-none d-lg-block">
        <div className="container">
          <ul className="list-unstyled d-flex align-items-center justify-content-start gap-4 m-0 py-3">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`nav-link-custom text-decoration-none text-dark pb-2 ${
                    activeLink === link ? "active" : ""
                  }`}
                  onClick={() => setActiveLink(link)}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbarthree;
