
import React, { useState } from "react";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { Logo } from "../person5/SharedComponents";

function CheckoutPage({ cartItems, goBack, goHome, onPlaceOrder }) {
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = cartItems.reduce(function (sum, item) {
    return sum + item.price * item.quantity;
  }, 0);

  function handleSubmit(event) {
    event.preventDefault();

    onPlaceOrder();
    setOrderPlaced(true);

    window.scrollTo(0, 0);
  }

  if (orderPlaced) {
    return (
      <main className="checkout-success">
        <CheckCircle size={65} />

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with Craftly.
          Your order has been received.
        </p>

        <button onClick={goHome}>
          Back to Home
        </button>
      </main>
    );
  }

  return (
    <main className="checkout-page">

      <Logo goHome={goHome} />

      <button className="back-button" onClick={goBack}>
        <ArrowLeft size={18} />
        Back to Shopping
      </button>

      <h1>Checkout</h1>

      <p className="checkout-subtitle">
        Complete your details to place your order.
      </p>

      <div className="checkout-container">

        <form className="checkout-form" onSubmit={handleSubmit}>

          <section className="checkout-section">
            <h2>Delivery Information</h2>

            <label>Full Name</label>
            <input type="text" placeholder="Enter your full name" required />

            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" required />

            <label>Phone Number</label>
            <input type="tel" placeholder="Enter your phone number" required />

            <label>Delivery Address</label>
            <textarea
              placeholder="Enter your full address"
              rows="4"
              required
            />
          </section>

          <section className="checkout-section">
            <h2>Payment Method</h2>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "Cash on Delivery"}
                onChange={function () {
                  setPaymentMethod("Cash on Delivery");
                }}
              />
              Cash on Delivery
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "Card"}
                onChange={function () {
                  setPaymentMethod("Card");
                }}
              />
              Credit / Debit Card (Demo)
            </label>
          </section>

          <button
            type="submit"
            className="place-order-button"
            disabled={cartItems.length === 0}
          >
            Place Order
          </button>

        </form>

        <section className="order-summary">
          <h2>Order Summary</h2>

          {cartItems.map(function (item) {
            return (
              <div className="summary-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div>
                  <h3>{item.name}</h3>
                  <p>Quantity: {item.quantity}</p>
                  <strong>
                    ${(item.price * item.quantity).toFixed(2)}
                  </strong>
                </div>
              </div>
            );
          })}

          <div className="summary-total">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>
        </section>

      </div>
    </main>
  );
}

export default CheckoutPage;
