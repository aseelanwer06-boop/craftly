
import React from "react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag
} from "lucide-react";

function CartDrawer({
  cartItems,
  onClose,
  updateQuantity,
  removeItem,
  onCheckout
}) {
  const total = cartItems.reduce(function (sum, item) {
    return sum + item.price * item.quantity;
  }, 0);

  return (
    <div className="cart-overlay" onClick={onClose}>

      <aside
        className="cart-drawer"
        onClick={function (event) {
          event.stopPropagation();
        }}
      >

        <div className="cart-header">
          <div>
            <h2>Shopping Bag</h2>
            <p>{cartItems.length} items in your bag</p>
          </div>

          <button
            className="cart-close"
            onClick={onClose}
          >
            <X size={22} />
          </button>
        </div>

        {cartItems.length === 0 ? (

          <div className="empty-cart">
            <ShoppingBag size={45} />

            <h3>Your bag is empty</h3>

            <p>Discover something handmade and special.</p>

            <button onClick={onClose}>
              Continue Shopping
            </button>
          </div>

        ) : (

          <>

            <div className="cart-items">

              {cartItems.map(function (item) {
                return (
                  <div className="cart-item" key={item.id}>

                    <img
                      src={item.image}
                      alt={item.name}
                    />

                    <div className="cart-item-info">

                      <h3>{item.name}</h3>

                      <p>${item.price}</p>

                      <div className="cart-quantity">

                        <button
                          onClick={function () {
                            updateQuantity(
                              item.id,
                              item.quantity - 1
                            );
                          }}
                        >
                          <Minus size={14} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={function () {
                            updateQuantity(
                              item.id,
                              item.quantity + 1
                            );
                          }}
                        >
                          <Plus size={14} />
                        </button>

                      </div>

                    </div>

                    <button
                      className="remove-item"
                      onClick={function () {
                        removeItem(item.id);
                      }}
                    >
                      <Trash2 size={18} />
                    </button>

                  </div>
                );
              })}

            </div>

            <div className="cart-footer">

              <div className="cart-total">
                <span>Subtotal</span>
                <strong>${total.toFixed(2)}</strong>
              </div>

              <p>Shipping and taxes calculated at checkout.</p>

              <button
                className="checkout-button"
                onClick={onCheckout}
              >
                Proceed to Checkout
              </button>

            </div>

          </>

        )}

      </aside>

    </div>
  );
}

export default CartDrawer;
