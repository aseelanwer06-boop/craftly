
import React from "react";
import { Star } from "lucide-react";

// 1. Logo Component
export function Logo({ goHome }) {
  return (
    <h2 className="logo" onClick={goHome}>
      craftly.
    </h2>
  );
}

// 2. Rating Component
export function Rating({ rating, reviewCount }) {
  return (
    <div className="shared-rating">
      <div className="shared-stars">
        {"★".repeat(Math.round(rating))}
        {"☆".repeat(5 - Math.round(rating))}
      </div>

      <span>{rating}</span>

      {reviewCount !== undefined && (
        <span>({reviewCount} Reviews)</span>
      )}
    </div>
  );
}

// 3. Category Tabs Component
export function CategoryTabs({
  categories,
  selectedCategory,
  onCategoryChange
}) {
  return (
    <div className="category-list">
      {categories.map(function (category) {
        return (
          <button
            key={category}
            className={
              selectedCategory === category
                ? "active-category"
                : ""
            }
            onClick={function () {
              onCategoryChange(category);
            }}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

// 4. Footer Component
export function Footer() {
  return (
    <footer className="site-footer">

      <div className="footer-content">

        <div>
          <h2 className="logo">craftly.</h2>

          <p>
            Handmade with love, created with meaning.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <a href="#marketplace">Shop</a>
          <a href="#about">About Us</a>
          <a href="#creators">Creators</a>
        </div>

        <div className="footer-links">
          <h3>Contact</h3>
          <p>Email: hello@craftly.com</p>
          <p>Alexandria, Egypt</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Craftly. All rights reserved.</p>
      </div>

    </footer>
  );
}
