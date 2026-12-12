
import React, { useState } from "react";
import { ArrowRight, ShoppingBag, UserRound } from "lucide-react";
import { photos } from "../data";

function IntroPage({ openMarketplace }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  function moveObjects(event) {
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;

    setMouse({ x: x, y: y });
  }

  return (
    <main className="intro" onMouseMove={moveObjects}>
      <nav className="intro-nav">
        <h2 className="logo">craftly.</h2>

        <div className="intro-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#shop">Shop</a>
        </div>

        <div className="intro-icons">
          <UserRound />
          <ShoppingBag />
        </div>
      </nav>

      <section className="intro-hero">
        <div className="intro-text">
          <p className="small-title">HANDMADE WITH LOVE</p>

          <h1>
            Find something
            <br />
            made with meaning.
          </h1>

          <p className="intro-description">
            Discover handmade products and the creators behind them.
          </p>

          <button onClick={openMarketplace}>
            Enter Craftly
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="floating-images">
          <img
            className="float-one"
            src={photos.heartMug}
            alt="Handmade ceramic mug"
            style={{
              transform: `translate(${mouse.x * 25}px, ${mouse.y * 25}px)`
            }}
          />

          <img
            className="float-two"
            src={photos.ceramicVase}
            alt="Ceramic vase"
            style={{
              transform: `translate(${mouse.x * -35}px, ${mouse.y * -35}px)`
            }}
          />
        </div>
      </section>
    </main>
  );
}

export default IntroPage;
