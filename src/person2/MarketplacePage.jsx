
import React, { useState, useEffect } from "react";
import { Search, Heart, ShoppingBag, UserRound } from "lucide-react";
import { products } from "../data";

import {
  Logo,
  Rating,
  CategoryTabs,
  Footer
} from "../person5/SharedComponents";

function MarketplacePage({ openProduct, openCart, goHome, cartCount }) {
  const [search, setSearch] = useState("");

  const [favorites, setFavorites] = useState(function () {
    const savedFavorites = localStorage.getItem("craftlyFavorites");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minRating, setMinRating] = useState("0");

  useEffect(function () {
    localStorage.setItem("craftlyFavorites", JSON.stringify(favorites));
  }, [favorites]);

  const categories = ["All", "Pottery", "Textiles", "Jewelry", "Gifts"];

  // Filter products
  const filteredProducts = products.filter(function (product) {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    const matchesMinPrice =
      minPrice === "" || product.price >= Number(minPrice);

    const matchesMaxPrice =
      maxPrice === "" || product.price <= Number(maxPrice);

    const matchesRating =
      minRating === "0" || product.rating >= Number(minRating);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesRating
    );
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort(function (a, b) {
    if (sortBy === "low-high") {
      return a.price - b.price;
    }

    if (sortBy === "high-low") {
      return b.price - a.price;
    }

    return 0;
  });

  // Toggle Favorite
  function toggleFavorite(id) {
    if (favorites.includes(id)) {
      setFavorites(
        favorites.filter(function (item) {
          return item !== id;
        })
      );
    } else {
      setFavorites([...favorites, id]);
    }
  }

  // Clear All Filters
  function clearFilters() {
    setSearch("");
    setCategory("All");
    setMinPrice("");
    setMaxPrice("");
    setMinRating("0");
    setSortBy("default");
  }

  return (
    <main className="marketplace">

      {/* Navigation */}
      <nav className="market-nav">

        <Logo goHome={goHome} />

        <div className="market-links">
          <a href="#marketplace">Shop</a>
          <a href="#about">About</a>
          <a href="#creators">Creators</a>
        </div>

        <div className="market-icons">
          <UserRound />

          <button
            className="market-cart-button"
            onClick={openCart}
          >
            <ShoppingBag />

            {cartCount > 0 && (
              <span className="cart-count">
                {cartCount}
              </span>
            )}
          </button>
        </div>

      </nav>

      {/* Heading */}
      <section className="market-heading">

        <p>MADE BY HAND, MADE WITH HEART</p>

        <h1>Discover Handmade Treasures</h1>

        <span>
          Find unique pieces created by talented independent makers.
        </span>

      </section>

      {/* Search */}
      <div className="market-search">

        <Search size={20} />

        <input
          type="text"
          placeholder="Search for products..."
          value={search}
          onChange={function (event) {
            setSearch(event.target.value);
          }}
        />

      </div>

      {/* Categories */}
      <CategoryTabs
        categories={categories}
        selectedCategory={category}
        onCategoryChange={setCategory}
      />

      {/* Price Filter */}
      <div className="price-filter">

        <label>Price Range:</label>

        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={function (event) {
            setMinPrice(event.target.value);
          }}
        />

        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={function (event) {
            setMaxPrice(event.target.value);
          }}
        />

      </div>

      {/* Rating Filter */}
      <div className="rating-filter">

        <label>Minimum Rating:</label>

        <select
          value={minRating}
          onChange={function (event) {
            setMinRating(event.target.value);
          }}
        >
          <option value="0">All Ratings</option>
          <option value="3">3 Stars & Above</option>
          <option value="4">4 Stars & Above</option>
          <option value="4.5">4.5 Stars & Above</option>
        </select>

      </div>

      {/* Sorting */}
      <div className="sort-container">

        <label htmlFor="sort-products">Sort by:</label>

        <select
          id="sort-products"
          value={sortBy}
          onChange={function (event) {
            setSortBy(event.target.value);
          }}
        >
          <option value="default">Default</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>

      </div>

      {/* Clear Filters Button */}
      <div className="clear-filters">

        <button onClick={clearFilters}>
          Clear All Filters
        </button>

      </div>

      {/* Products */}
      <section className="product-grid">

        {sortedProducts.map(function (product) {
          const isFavorite = favorites.includes(product.id);

          return (
            <div
              className="product-card"
              key={product.id}
              onClick={function () {
                openProduct(product);
              }}
            >

              <div className="product-image">

                <img
                  src={product.image}
                  alt={product.name}
                />

                <button
                  className="favorite-button"
                  onClick={function (event) {
                    event.stopPropagation();
                    toggleFavorite(product.id);
                  }}
                >
                  <Heart
                    fill={isFavorite ? "#a16d45" : "none"}
                    color={isFavorite ? "#a16d45" : "#29251f"}
                  />
                </button>

              </div>

              <div className="product-info">

                <p>{product.category}</p>

                <h3>{product.name}</h3>

                <span>By {product.maker}</span>

                <div className="product-bottom">

                  <strong>${product.price}</strong>

                  <Rating
                    rating={product.rating}
                    reviewCount={product.reviewCount}
                  />

                </div>

              </div>

            </div>
          );
        })}

      </section>

      {/* No Products Message */}
      {sortedProducts.length === 0 && (
        <p className="no-products">
          No products found.
        </p>
      )}

      <Footer />

    </main>
  );
}

export default MarketplacePage;
