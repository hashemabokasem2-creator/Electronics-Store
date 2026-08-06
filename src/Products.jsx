import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import {
  BsChevronLeft,
  BsChevronRight,
  BsHeart,
  BsArrowRepeat,
  BsEye,
  BsCart3,
} from "react-icons/bs";
import imageone from "./assets/product01.png";
import imagetwo from "./assets/product03.png";
import imagethree from "./assets/product04.png";

function Products({ addToCart }) {
  const [activeTab, setActiveTab] = useState("Laptops");

  const categoryTabs = ["Laptops", "Smartphones", "Cameras", "Accessories"];
  return (
    <>
      <section className="container mt-5 mb-5">
        <div className="row justify-content-center align-items-center g-3">
          <div className="col-12 col-md-5 text-center text-md-start">
            <h3
              className="fw-bold text-uppercase m-0"
              style={{ color: "var(--text-dark, #1e1f29)" }}
            >
              New Products
            </h3>
          </div>
          <div className="col-12 col-md-5">
            <ul className="list-unstyled d-flex align-items-center justify-content-center justify-content-md-end gap-3 gap-lg-4 m-0 p-0">
              {categoryTabs.map((tab) => (
                <li key={tab}>
                  <button
                    type="button"
                    className={`nav-link-custom btn p-0 border-0 bg-transparent fw-semibold ${
                      activeTab === tab ? "active" : ""
                    }`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="row mt-4">
          <div className="col-12 position-relative">
            <Swiper
              modules={[Autoplay, Navigation]}
              spaceBetween={20}
              slidesPerView={1}
              loop={true}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              onBeforeInit={(swiper) => {
                swiper.params.navigation.prevEl = ".custom-swiper-prev";
                swiper.params.navigation.nextEl = ".custom-swiper-next";
              }}
              navigation={{
                prevEl: ".custom-swiper-prev",
                nextEl: ".custom-swiper-next",
              }}
              breakpoints={{
                576: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                992: { slidesPerView: 4 },
              }}
              className="mySwiper p-2"
            >
              <SwiperSlide>
                <div className="product-card position-relative border bg-white p-3 text-center">
                  <div className="product-badges position-absolute top-0 end-0 p-2 d-flex gap-1 z-2">
                    <span className="badge border rounded-1 border-danger text-danger bg-white fw-normal px-3 py-2">
                      -30%
                    </span>
                    <span className="badge rounded-1 bg-danger text-white fw-normal px-3 py-2">
                      NEW
                    </span>
                  </div>
                  <div className="product-img mb-3">
                    <img src={imageone} alt="Product" className="img-fluid" />
                  </div>
                  <div className="product-body">
                    <p className="product-category text-muted small text-uppercase mb-1">
                      Category
                    </p>
                    <h6 className="product-title fw-bold text-dark mb-2">
                      PRODUCT NAME GOES HERE
                    </h6>
                    <div className="product-price mb-2">
                      <span className="text-danger fw-bold fs-5 me-2">
                        $980.00
                      </span>
                      <span className="text-muted text-decoration-line-through small">
                        $990.00
                      </span>
                    </div>
                    <div className="product-rating text-danger mb-3">
                      ★ ★ ★ ★ ★
                    </div>

                    <div className="product-actions d-flex justify-content-center gap-3 border-top pt-2 text-secondary">
                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsHeart />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          add to wishlist
                        </span>
                      </button>

                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsArrowRepeat />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          add to compare
                        </span>
                      </button>
                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsEye />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          quick view
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="product-add-to-cart position-absolute start-0 end-0 p-3 bg-dark">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          id: 1,
                          title: "PRODUCT NAME GOES HERE",
                          price: 980.0,
                          image: imageone,
                        })
                      }
                      className="add-to-cart-btn btn fw-bold rounded-pill mx-auto d-flex align-items-center justify-content-center gap-2"
                    >
                      <BsCart3 className="cart-icon" />
                      <span>ADD TO CART</span>
                    </button>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="product-card position-relative border bg-white p-3 text-center">
                  <div className="product-badges position-absolute top-0 end-0 p-2 d-flex gap-1 z-2">
                    <span className="badge rounded-1 bg-danger text-white fw-normal px-3 py-2">
                      NEW
                    </span>
                  </div>
                  <div className="product-img mb-3">
                    <img src={imagetwo} alt="Product" className="img-fluid" />
                  </div>
                  <div className="product-body">
                    <p className="product-category text-muted small text-uppercase mb-1">
                      Category
                    </p>
                    <h6 className="product-title fw-bold text-dark mb-2">
                      PRODUCT NAME GOES HERE
                    </h6>
                    <div className="product-price mb-2">
                      <span className="text-danger fw-bold fs-5 me-2">
                        $980.00
                      </span>
                      <span className="text-muted text-decoration-line-through small">
                        $990.00
                      </span>
                    </div>
                    <div className="product-rating text-danger mb-3">
                      ★ ★ ★ ★ ★
                    </div>

                    <div className="product-actions d-flex justify-content-center gap-3 border-top pt-2 text-secondary">
                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsHeart />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          add to wishlist
                        </span>
                      </button>

                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsArrowRepeat />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          add to compare
                        </span>
                      </button>
                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsEye />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          quick view
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="product-add-to-cart position-absolute start-0 end-0 p-3 bg-dark">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          id: 2,
                          title: "PRODUCT NAME GOES HERE",
                          price: 980.0,
                          image: imagetwo,
                        })
                      }
                      className="add-to-cart-btn btn fw-bold rounded-pill mx-auto d-flex align-items-center justify-content-center gap-2"
                    >
                      <BsCart3 className="cart-icon" />
                      <span>ADD TO CART</span>
                    </button>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="product-card position-relative border bg-white p-3 text-center">
                  <div className="product-badges position-absolute top-0 end-0 p-2 d-flex gap-1 z-2">
                    <span className="badge border rounded-1 border-danger text-danger bg-white fw-normal px-3 py-2">
                      -30%
                    </span>
                  </div>
                  <div className="product-img mb-3">
                    <img src={imagethree} alt="Product" className="img-fluid" />
                  </div>
                  <div className="product-body">
                    <p className="product-category text-muted small text-uppercase mb-1">
                      Category
                    </p>
                    <h6 className="product-title fw-bold text-dark mb-2">
                      PRODUCT NAME GOES HERE
                    </h6>
                    <div className="product-price mb-2">
                      <span className="text-danger fw-bold fs-5 me-2">
                        $980.00
                      </span>
                      <span className="text-muted text-decoration-line-through small">
                        $990.00
                      </span>
                    </div>
                    <div className="product-rating text-danger mb-3">
                      ★ ★ ★ ★ ★
                    </div>

                    <div className="product-actions d-flex justify-content-center gap-3 border-top pt-2 text-secondary">
                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsHeart />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          add to wishlist
                        </span>
                      </button>

                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsArrowRepeat />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          add to compare
                        </span>
                      </button>
                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsEye />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          quick view
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="product-add-to-cart position-absolute start-0 end-0 p-3 bg-dark">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          id: 3,
                          title: "PRODUCT NAME GOES HERE",
                          price: 980.0,
                          image: imagethree,
                        })
                      }
                      className="add-to-cart-btn btn fw-bold rounded-pill mx-auto d-flex align-items-center justify-content-center gap-2"
                    >
                      <BsCart3 className="cart-icon" />
                      <span>ADD TO CART</span>
                    </button>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="product-card position-relative border bg-white p-3 text-center">
                  <div className="product-img mb-3">
                    <img src={imageone} alt="Product" className="img-fluid" />
                  </div>
                  <div className="product-body">
                    <p className="product-category text-muted small text-uppercase mb-1">
                      Category
                    </p>
                    <h6 className="product-title fw-bold text-dark mb-2">
                      PRODUCT NAME GOES HERE
                    </h6>
                    <div className="product-price mb-2">
                      <span className="text-danger fw-bold fs-5 me-2">
                        $980.00
                      </span>
                      <span className="text-muted text-decoration-line-through small">
                        $990.00
                      </span>
                    </div>
                    <div className="product-rating text-danger mb-3">
                      ★ ★ ★ ★ ★
                    </div>

                    <div className="product-actions d-flex justify-content-center gap-3 border-top pt-2 text-secondary">
                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsHeart />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          add to wishlist
                        </span>
                      </button>

                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsArrowRepeat />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          add to compare
                        </span>
                      </button>
                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsEye />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          quick view
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="product-add-to-cart position-absolute start-0 end-0 p-3 bg-dark">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          id: 4,
                          title: "PRODUCT NAME GOES HERE",
                          price: 980.0,
                          image: imageone,
                        })
                      }
                      className="add-to-cart-btn btn fw-bold rounded-pill mx-auto d-flex align-items-center justify-content-center gap-2"
                    >
                      <BsCart3 className="cart-icon" />
                      <span>ADD TO CART</span>
                    </button>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="product-card position-relative border bg-white p-3 text-center">
                  <div className="product-img mb-3">
                    <img src={imagetwo} alt="Product" className="img-fluid" />
                  </div>
                  <div className="product-body">
                    <p className="product-category text-muted small text-uppercase mb-1">
                      Category
                    </p>
                    <h6 className="product-title fw-bold text-dark mb-2">
                      PRODUCT NAME GOES HERE
                    </h6>
                    <div className="product-price mb-2">
                      <span className="text-danger fw-bold fs-5 me-2">
                        $980.00
                      </span>
                      <span className="text-muted text-decoration-line-through small">
                        $990.00
                      </span>
                    </div>
                    <div className="product-rating text-danger mb-3">
                      ★ ★ ★ ★ ★
                    </div>

                    <div className="product-actions d-flex justify-content-center gap-3 border-top pt-2 text-secondary">
                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsHeart />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          add to wishlist
                        </span>
                      </button>

                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsArrowRepeat />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          add to compare
                        </span>
                      </button>
                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsEye />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          quick view
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="product-add-to-cart position-absolute start-0 end-0 p-3 bg-dark">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          id: 5,
                          title: "PRODUCT NAME GOES HERE",
                          price: 980.0,
                          image: imagetwo,
                        })
                      }
                      className="add-to-cart-btn btn fw-bold rounded-pill mx-auto d-flex align-items-center justify-content-center gap-2"
                    >
                      <BsCart3 className="cart-icon" />
                      <span>ADD TO CART</span>
                    </button>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="product-card position-relative border bg-white p-3 text-center">
                  <div className="product-img mb-3">
                    <img src={imagethree} alt="Product" className="img-fluid" />
                  </div>
                  <div className="product-body">
                    <p className="product-category text-muted small text-uppercase mb-1">
                      Category
                    </p>
                    <h6 className="product-title fw-bold text-dark mb-2">
                      PRODUCT NAME GOES HERE
                    </h6>
                    <div className="product-price mb-2">
                      <span className="text-danger fw-bold fs-5 me-2">
                        $980.00
                      </span>
                      <span className="text-muted text-decoration-line-through small">
                        $990.00
                      </span>
                    </div>
                    <div className="product-rating text-danger mb-3">
                      ★ ★ ★ ★ ★
                    </div>

                    <div className="product-actions d-flex justify-content-center gap-3 border-top pt-2 text-secondary">
                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsHeart />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          add to wishlist
                        </span>
                      </button>

                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsArrowRepeat />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          add to compare
                        </span>
                      </button>
                      <button
                        type="button"
                        className="action-btn btn position-relative p-0 rounded-circle d-flex align-items-center justify-content-center"
                      >
                        <BsEye />
                        <span className="tooltip-text position-absolute bg-dark text-white text-uppercase px-3 py-2 rounded-1">
                          quick view
                        </span>
                      </button>
                    </div>
                  </div>
                  <div className="product-add-to-cart position-absolute start-0 end-0 p-3 bg-dark">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          id: 6,
                          title: "PRODUCT NAME GOES HERE",
                          price: 980.0,
                          image: imagethree,
                        })
                      }
                      className="add-to-cart-btn btn fw-bold rounded-pill mx-auto d-flex align-items-center justify-content-center gap-2"
                    >
                      <BsCart3 className="cart-icon" />
                      <span>ADD TO CART</span>
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>

            <div className="d-flex justify-content-end gap-2 mt-3 pe-2">
              <button
                type="button"
                className="custom-swiper-prev custom-swiper-btn rounded-circle d-flex align-items-center justify-content-center p-0"
                aria-label="Previous Slide"
              >
                <BsChevronLeft />
              </button>

              <button
                type="button"
                className="custom-swiper-next custom-swiper-btn rounded-circle d-flex align-items-center justify-content-center p-0"
                aria-label="Next Slide"
              >
                <BsChevronRight />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Products;
