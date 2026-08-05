import React from "react";
import { BsArrowRightCircleFill } from "react-icons/bs";
import imageone from "./assets/shop01.png";
import imagetwo from "./assets/shop03.png";
import imagethree from "./assets/shop02.png";

function Cards() {
  return (
    <>
      <section className="container mt-5">
        <div className="row g-4">
          <div className="col-12 col-md-4">
            <div className="banner-card position-relative overflow-hidden rounded-1">
              <img
                src={imageone}
                alt="Laptop Collection"
                className="banner-img w-100 h-100 object-fit-cover position-absolute top-0 start-0"
              />
              <div className="banner-overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-start p-4">
                <h3 className="text-white fw-bold mb-2">
                  Laptop <br /> Collection
                </h3>
                <a
                  href="#"
                  className="text-white text-decoration-none fw-semibold d-inline-flex align-items-center gap-2"
                >
                  SHOP NOW <BsArrowRightCircleFill />
                </a>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="banner-card position-relative overflow-hidden rounded-1">
              <img
                src={imagetwo}
                alt="Accessories Collection"
                className="banner-img w-100 h-100 object-fit-cover position-absolute top-0 start-0"
              />
              <div className="banner-overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-start p-4">
                <h3 className="text-white fw-bold mb-2">
                  Accessories <br /> Collection
                </h3>
                <a
                  href="#"
                  className="text-white text-decoration-none fw-semibold d-inline-flex align-items-center gap-2"
                >
                  SHOP NOW <BsArrowRightCircleFill />
                </a>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="banner-card position-relative overflow-hidden rounded-1">
              <img
                src={imagethree}
                alt="Cameras Collection"
                className="banner-img w-100 h-100 object-fit-cover position-absolute top-0 start-0"
              />
              <div className="banner-overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-start p-4">
                <h3 className="text-white fw-bold mb-2">
                  Cameras <br /> Collection
                </h3>
                <a
                  href="#"
                  className="text-white text-decoration-none fw-semibold d-inline-flex align-items-center gap-2"
                >
                  SHOP NOW <BsArrowRightCircleFill />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Cards;
