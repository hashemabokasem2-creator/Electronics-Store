import React from "react";
import imageone from "./assets/shop01.png";
import imagetwo from "./assets/shop03.png";

function Timers() {
  return (
    <>
      <section className="hot-deal-section py-5 mb-5">
        <div className="container">
          <div className="row align-items-center text-center">
            <div className="col-md-4 mb-4 mb-md-0">
              <div className="hot-deal-img">
                <img
                  src={imageone}
                  alt="Laptop Deal"
                  className="img-fluid"
                />
              </div>
            </div>
            <div className="col-md-4 mb-4 mb-md-0">
              <div className="hot-deal-content">
                <div className="countdown-timer d-flex justify-content-center gap-2 mb-4">
                  <div className="timer-circle d-flex flex-column justify-content-center align-items-center text-white rounded-circle">
                    <span className="fw-bold fs-5 lh-1">02</span>
                    <small className="text-uppercase">DAYS</small>
                  </div>
                  <div className="timer-circle d-flex flex-column justify-content-center align-items-center text-white rounded-circle">
                    <span className="fw-bold fs-5 lh-1">10</span>
                    <small className="text-uppercase">HOURS</small>
                  </div>
                  <div className="timer-circle d-flex flex-column justify-content-center align-items-center text-white rounded-circle">
                    <span className="fw-bold fs-5 lh-1">34</span>
                    <small className="text-uppercase">MINS</small>
                  </div>
                  <div className="timer-circle d-flex flex-column justify-content-center align-items-center text-white rounded-circle">
                    <span className="fw-bold fs-5 lh-1">60</span>
                    <small className="text-uppercase">SECS</small>
                  </div>
                </div>
                <h3 className="fw-bold text-uppercase mb-2">
                  HOT DEAL THIS WEEK
                </h3>
                <p className="text-muted text-uppercase mb-4">
                  NEW COLLECTION UP TO 50% OFF
                </p>
                <button
                  type="button"
                  className="btn shop-now-btn text-white fw-bold text-uppercase px-4 py-2 rounded-pill"
                >
                  SHOP NOW
                </button>
              </div>
            </div>
            <div className="col-md-4">
              <div className="hot-deal-img">
                <img
                  src={imagetwo}
                  alt="Headphones Deal"
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Timers;
