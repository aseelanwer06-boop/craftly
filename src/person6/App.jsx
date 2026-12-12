
import React, { useState, useEffect } from "react";

import IntroPage from "../person1/IntroPage";
import MarketplacePage from "../person2/MarketplacePage";
import ProductPage from "../person3/ProductPage";
import CartDrawer from "../person4/CartDrawer";
import CheckoutPage from "../person4/CheckoutPage";

function App() {
  const [currentPage, setCurrentPage] = useState("intro");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [cartItems, setCartItems] = useState(function () {
    const savedCart = localStorage.getItem("craftlyCart");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [cartOpen, setCartOpen] = useState(false);

  const cartCount = cartItems.reduce(function (total, item) {
    return total + item.quantity;
  }, 0);

  useEffect(function () {
    localStorage.setItem("craftlyCart", JSON.stringify(cartItems));
  }, [cartItems]);

  function openProduct(product) {
    setSelectedProduct(product);
    setCurrentPage("product");
    window.scrollTo(0, 0);
  }

  function goBack() {
    setCurrentPage("marketplace");
    window.scrollTo(0, 0);
  }

  function goHome() {
    setCurrentPage("intro");
    setCartOpen(false);
    window.scrollTo(0, 0);
  }

  function addToCart(product, quantity) {
    setCartItems(function (previousItems) {
      const existingItem = previousItems.find(function (item) {
        return item.id === product.id;
      });

      if (existingItem) {
        return previousItems.map(function (item) {
          if (item.id === product.id) {
            return {
              ...item,
              quantity: item.quantity + quantity
            };
          }

          return item;
        });
      }

      return [
        ...previousItems,
        {
          ...product,
          quantity: quantity
        }
      ];
    });

    setCartOpen(true);
  }

  function updateQuantity(id, newQuantity) {
    if (newQuantity < 1) {
      return;
    }

    setCartItems(function (previousItems) {
      return previousItems.map(function (item) {
        if (item.id === id) {
          return {
            ...item,
            quantity: newQuantity
          };
        }

        return item;
      });
    });
  }

  function removeItem(id) {
    setCartItems(function (previousItems) {
      return previousItems.filter(function (item) {
        return item.id !== id;
      });
    });
  }

  function completeOrder() {
    setCartItems([]);
  }

  return (
    <>
      {currentPage === "intro" && (
        <IntroPage
          openMarketplace={function () {
            setCurrentPage("marketplace");
            window.scrollTo(0, 0);
          }}
        />
      )}

      {currentPage === "marketplace" && (
        <MarketplacePage
          openProduct={openProduct}
          openCart={function () {
            setCartOpen(true);
          }}
          goHome={goHome}
          cartCount={cartCount}
        />
      )}

      {currentPage === "product" && (
        <ProductPage
          product={selectedProduct}
          goBack={goBack}
          addToCart={addToCart}
          goHome={goHome}
        />
      )}

      {currentPage === "checkout" && (
        <CheckoutPage
          cartItems={cartItems}
          goBack={goBack}
          goHome={goHome}
          onPlaceOrder={completeOrder}
        />
      )}

      {cartOpen && (
        <CartDrawer
          cartItems={cartItems}
          onClose={function () {
            setCartOpen(false);
          }}
          updateQuantity={updateQuantity}
          removeItem={removeItem}
          onCheckout={function () {
            setCartOpen(false);
            setCurrentPage("checkout");
            window.scrollTo(0, 0);
          }}
        />
      )}
    </>
  );
}

export default App;
