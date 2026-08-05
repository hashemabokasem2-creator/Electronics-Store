import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";
import imgone from "./assets/product01.png";
import imgtwo from "./assets/product05.png";
import imgthree from "./assets/product03.png";
import imgfour from "./assets/product07.png";
import imgfive from "./assets/shop01.png";
import imgsix from "./assets/shop03.png";

function Productstwo() {
  return (
    <>
      <section className="container mt-5 mb-5">
        <div className="row">
          <div className="col-md-4">
            <div className="column-header d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold text-uppercase m-0">TOP SELLING</h5>
              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="custom-nav-btn custom-prev-btn-one rounded-circle d-flex align-items-center justify-content-center"
                >
                  <BsChevronLeft />
                </button>
                <button
                  type="button"
                  className="custom-nav-btn custom-next-btn-one rounded-circle d-flex align-items-center justify-content-center"
                >
                  <BsChevronRight />
                </button>
              </div>
            </div>
            <Swiper
              modules={[Navigation, Autoplay]}
              navigation={{
                prevEl: ".custom-prev-btn-one",
                nextEl: ".custom-next-btn-one",
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              loop={true}
              slidesPerView={1}
              spaceBetween={0}
            >
              <SwiperSlide>
                <div className="d-flex flex-column gap-3">
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgone} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgtwo} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgthree} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="d-flex flex-column gap-3">
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgfour} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgfive} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgsix} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
           <div className="col-md-4">
            <div className="column-header d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold text-uppercase m-0">TOP SELLING</h5>
              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="custom-nav-btn custom-prev-btn-two rounded-circle d-flex align-items-center justify-content-center"
                >
                  <BsChevronLeft />
                </button>
                <button
                  type="button"
                  className="custom-nav-btn custom-next-btn-two rounded-circle d-flex align-items-center justify-content-center"
                >
                  <BsChevronRight />
                </button>
              </div>
            </div>
            <Swiper
              modules={[Navigation, Autoplay]}
              navigation={{
                prevEl: ".custom-prev-btn-two",
                nextEl: ".custom-next-btn-two",
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              loop={true}
              slidesPerView={1}
              spaceBetween={0}
            >
              <SwiperSlide>
                <div className="d-flex flex-column gap-3">
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgone} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgtwo} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgthree} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="d-flex flex-column gap-3">
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgfour} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgfive} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgsix} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
           <div className="col-md-4">
            <div className="column-header d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold text-uppercase m-0">TOP SELLING</h5>
              <div className="d-flex gap-2">
                <button
                  type="button"
                  className="custom-nav-btn custom-prev-btn-thre rounded-circle d-flex align-items-center justify-content-center"
                >
                  <BsChevronLeft />
                </button>
                <button
                  type="button"
                  className="custom-nav-btn custom-next-btn-thre rounded-circle d-flex align-items-center justify-content-center"
                >
                  <BsChevronRight />
                </button>
              </div>
            </div>
            <Swiper
              modules={[Navigation, Autoplay]}
              navigation={{
                prevEl: ".custom-prev-btn-thre",
                nextEl: ".custom-next-btn-thre",
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              loop={true}
              slidesPerView={1}
              spaceBetween={0}
            >
              <SwiperSlide>
                <div className="d-flex flex-column gap-3">
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgone} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgtwo} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgthree} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="d-flex flex-column gap-3">
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgfour} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgfive} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                  <div className="small-product-item d-flex align-items-center gap-3">
                    <div className="small-product-img flex-shrink-0">
                      <img src={imgsix} alt="Product" className="img-fluid" />
                    </div>
                    <div>
                      <span className="text-uppercase text-muted small d-block mb-1">
                        CATEGORY
                      </span>
                      <h6 className="fw-bold text-uppercase mb-1">
                        PRODUCT NAME GOES HERE
                      </h6>
                      <div className="d-flex align-items-center gap-2">
                        <span className="fw-bold text-danger fs-6">
                          $980.00
                        </span>
                        <del className="text-muted small">$990.00</del>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </section>
    </>
  );
}

export default Productstwo;
