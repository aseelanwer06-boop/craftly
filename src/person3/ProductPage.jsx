
import React, { useState } from "react";
import { ArrowLeft, ShoppingBag, Heart, Star } from "lucide-react";
import {
  Logo,
  Rating
} from "../person5/SharedComponents";
function ProductPage({ product, goBack, addToCart, goHome }) {
  const [quantity, setQuantity] = useState(1);
  const [favorite, setFavorite] = useState(false);

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <main className="details-page">

      <nav className="details-nav">
        <Logo goHome={goHome} />

        <button className="back-button" onClick={goBack}>
          <ArrowLeft size={18} />
          Back to Shop
        </button>

        <ShoppingBag />
      </nav>

      <section className="details-container">

        <div className="details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="details-info">

          <p className="details-category">{product.category}</p>

          <h1>{product.name}</h1>

          <p className="details-maker">
            Handmade by <strong>{product.maker}</strong>
          </p>

         <Rating
  rating={product.rating}
  reviewCount={product.reviewCount}
/>

          <h2 className="details-price">${product.price}</h2>

          <p className="details-description">
            {product.description}
          </p>

          <div className="details-material">
            <p><strong>Material:</strong> {product.material}</p>
          </div>

          <div className="quantity-area">
            <strong>Quantity:</strong>

            <div className="quantity-control">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                -
              </button>

              <span>{quantity}</span>

              <button onClick={() => setQuantity(quantity + 1)}>
                +
              </button>
            </div>
          </div>

          <div className="details-actions">
            <button
              className="add-cart-button"
              onClick={() => addToCart(product, quantity)}
            >
              <ShoppingBag size={18} />
              Add to Bag
            </button>

            <button
              className="details-favorite"
              onClick={() => setFavorite(!favorite)}
            >
              <Heart
                fill={favorite ? "#a16d45" : "none"}
                color="#a16d45"
              />
            </button>
          </div>

        </div>
      </section>

      <section className="reviews-section">

        <h2>Customer Reviews</h2>

        <div className="reviews-summary">
          <h1>{product.rating}</h1>

          <div>
            <div className="review-stars">★★★★★</div>
            <p>Based on {product.reviewCount} reviews</p>
          </div>
        </div>

        <div className="reviews-list">
         
{(product.reviews || []).map(function (review, index) {
  return (
    <div className="review-card" key={index}>
      <h3>{review.name}</h3>

      <div className="review-stars">
        {"★".repeat(review.rating)}
        {"☆".repeat(5 - review.rating)}
      </div>

      <p>{review.comment}</p>
    </div>
  );
})}
</div>

</section>

</main>
);
}

export default ProductPage;
