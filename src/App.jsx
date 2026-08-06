import React, { useState } from "react";
import Navbarone from "./Navbarone.jsx";
import Navbartwo from "./Navbartwo.jsx";
import Navbarthree from "./Navbarthree.jsx";
import Cards from "./Cards.jsx";
import Products from "./Products.jsx";
import Timers from "./Timers.jsx";
import Productstwo from "./Productstwo.jsx";
import Contents from "./contents.jsx";
import Footer from "./Footer.jsx";
import { BsCheckCircleFill } from "react-icons/bs";

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("shopping_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  React.useEffect(() => {
    localStorage.setItem("shopping_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);

      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
    setShowToast(false);
    setTimeout(() => {
      setToastMessage("Product added successfully.");
      setShowToast(true);
    }, 50);
  };

  React.useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [showToast]);
  return (
    <>
      <Navbarone />
      <Navbartwo cart={cart} setCart={setCart} />
      <Navbarthree />
      <Cards />
      <Products addToCart={addToCart} />
      <Timers />
      <Products addToCart={addToCart} />
      <Productstwo />
      <Contents />
      <Footer />

      {showToast && (
        <div
          className="position-fixed bottom-0 end-0 p-3"
          style={{ zIndex: 1100 }}
        >
          <div
            className="toast show align-items-center text-white bg-success border-0 shadow-lg"
            role="alert"
          >
            <div className="d-flex align-items-center p-2">
              <div className="toast-body d-flex align-items-center gap-2">
                <BsCheckCircleFill className="text-white flex-shrink-0 fs-5" />
                <span className="fw-semibold fs-7">{toastMessage}</span>
              </div>

              <button
                type="button"
                className="btn-close btn-close-white me-2 m-auto shadow-none"
                onClick={() => setShowToast(false)}
              ></button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
