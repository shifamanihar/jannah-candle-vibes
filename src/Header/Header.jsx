import React from "react";
import "./Header.css";

export default function Header({
  activePage,
  setActivePage,
  onSelectCategory,
  cartCount,
}) {
  return (
    <>
      <div className="announcement-strip">
        Handmade with warmth in India • Direct WhatsApp Ordering Available
      </div>
      <header className="main-header">
        <div className="header-container">
          <button
            type="button"
            className="header-brand"
            onClick={() => {
              setActivePage("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <img
              src="/logo.jpeg"
              alt="Jannah Candle Vibes"
              className="header-logo"
            />
            <div>
              <span className="header-title">JANNAH CANDLE VIBES</span>
              <span className="header-sub">Artisanal Candle Studio</span>
            </div>
          </button>

          <nav className="header-menu">
            <button
              type="button"
              className={activePage === "home" ? "active" : ""}
              onClick={() => setActivePage("home")}
            >
              Home
            </button>
            <button
              type="button"
              className={activePage === "shop" ? "active" : ""}
              onClick={() => onSelectCategory("All Pieces")}
            >
              Shop All
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory("Diya Collection")}
            >
              Diyas
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory("Flower Bouquets")}
            >
              Bouquets
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory("Jar Candles")}
            >
              Jar Candles
            </button>
          </nav>

          <button
            type="button"
            className="header-bag-btn"
            onClick={() => {
              setActivePage("cart");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Bag <span className="bag-counter">{cartCount}</span>
          </button>
        </div>
      </header>
    </>
  );
}
