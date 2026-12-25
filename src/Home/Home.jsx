import React, { useState, useEffect } from "react";
import "./Home.css";
import { PRODUCTS } from "../data/productsData";

const SLIDES = [
  {
    id: 1,
    tag: "Handcrafted Floral Bouquets",
    title: <>Blooms that never wilt, crafted to <em>glow.</em></>,
    desc: "Hand-poured daisy candle bouquets wrapped in luxury paper and satin ribbons — starting at ₹60.",
    image: "/images/bouquet/5flower-bouquet.jpeg",
    btnText: "Shop Bouquets",
    category: "Flower Bouquets",
  },
  {
    id: 2,
    tag: "Artisanal Tin & Jar Candles",
    title: <>A little warmth, dressed in <em>petals.</em></>,
    desc: "Heart-filled gel jars, iced latte candles, and floral tins in 7+ pastel shades.",
    image: "/images/gift/medium-tin1.jpg",
    btnText: "Explore Jar Candles",
    category: "Jar Candles",
  },
  {
    id: 3,
    tag: "Festive Wax Diyas & Favors",
    title: <>Made with love for your <em>little moments.</em></>,
    desc: "Intricately carved wax diyas and net-wrapped daisy return gifts for weddings & celebrations.",
    image: "/images/giya/large1.jpeg",
    btnText: "Shop Diya Collection",
    category: "Diya Collection",
  },
];

const CAT_TILES = [
  { title: "Flower Bouquets", sub: "Starting ₹60", img: "/images/bouquet/1flower-bouquet2.jpeg", cat: "Flower Bouquets" },
  { title: "Diya Collection", sub: "From ₹20", img: "/images/giya/packof4-design-medium1.jpg", cat: "Diya Collection" },
  { title: "Jar Candles", sub: "Hearts & Roses", img: "/images/jarcandle/heartjar-large2.jpeg", cat: "Jar Candles" },
  { title: "Special Candles", sub: "Latte & Tins", img: "/images/jarcandle/icelaty-medium1.jpg", cat: "Special Candles" },
];

function HomeProductCard({ product, onAddToCart, onOpenProduct }) {
  const [idx, setIdx] = useState(0);
  const current = product.variants[idx] || product.variants[0];

  return (
    <div className="candle-card">
      <div className="candle-thumb" onClick={() => onOpenProduct(product, idx)}>
        {product.badge && <span className="candle-tag">{product.badge}</span>}
        <img src={current.image} alt={product.name} loading="lazy" />
      </div>
      <div className="candle-info">
        <span className="candle-cat">{product.category}</span>
        <h3 className="candle-name" onClick={() => onOpenProduct(product, idx)}>
          {product.name}
        </h3>

        {product.variants.length > 1 && (
          <div className="swatches-list">
            {product.variants.map((v, i) => (
              <button
                key={v.name}
                type="button"
                title={v.name}
                className={`color-dot ${idx === i ? "selected" : ""}`}
                style={{ backgroundColor: v.hex }}
                onClick={() => setIdx(i)}
              />
            ))}
          </div>
        )}

        <div className="candle-bottom">
          <span className="candle-price">₹{product.price}</span>
          <button
            type="button"
            className="mini-add-btn"
            onClick={() => onAddToCart(product, current, 1)}
          >
            + Add to Bag
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Home({ onSelectCategory, onAddToCart, onOpenProduct }) {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const signatureIds = [
    "medium-floral-tin-candle",
    "single-flower-bouquet",
    "heart-jar-candle",
    "ice-latte-candle",
    "large-design-diya",
    "jar-with-daisy-flower",
    "couple-hug-sculpture",
    "daisy-net-packaging",
  ];
  const bestsellers = PRODUCTS.filter((p) => signatureIds.includes(p.id));

  return (
    <main>
      {/* Hero Carousel */}
      <section className="hero-wrap">
        <div className="carousel-box">
          <button
            type="button"
            className="nav-arrow left"
            onClick={() => setSlideIdx((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)}
          >
            ‹
          </button>

          {SLIDES.map((s, i) => (
            <div key={s.id} className={`slide-item ${i === slideIdx ? "active" : ""}`}>
              <div className="slide-text">
                <span className="slide-tag">{s.tag}</span>
                <h1>{s.title}</h1>
                <p>{s.desc}</p>
                <div className="slide-btns">
                  <button
                    type="button"
                    className="btn-dark"
                    onClick={() => onSelectCategory(s.category)}
                  >
                    {s.btnText}
                  </button>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => onSelectCategory("All Pieces")}
                  >
                    View Full Catalog
                  </button>
                </div>
              </div>
              <div className="slide-img-box">
                <img src={s.image} alt={s.tag} />
              </div>
            </div>
          ))}

          <button
            type="button"
            className="nav-arrow right"
            onClick={() => setSlideIdx((prev) => (prev + 1) % SLIDES.length)}
          >
            ›
          </button>

          <div className="dots-row">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className={`dot-btn ${i === slideIdx ? "active" : ""}`}
                onClick={() => setSlideIdx(i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-container">
        <div className="heading-center">
          <span>Curated Collections</span>
          <h2>Shop by Candle Style</h2>
          <p>Small-batch pieces poured with warmth for gifting and home corners.</p>
        </div>
        <div className="cat-cards-grid">
          {CAT_TILES.map((c) => (
            <div key={c.title} className="cat-tile" onClick={() => onSelectCategory(c.cat)}>
              <img src={c.img} alt={c.title} loading="lazy" />
              <div className="cat-tile-info">
                <h3>{c.title}</h3>
                <span>{c.sub} →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Signature Bestsellers */}
      <section className="section-container" style={{ paddingBottom: "64px" }}>
        <div className="heading-center">
          <span>Customer Favourites</span>
          <h2>Signature Pieces</h2>
          <p>Tap any colour dot to preview shades or click a card for full details.</p>
        </div>
        <div className="bestsellers-grid">
          {bestsellers.map((item) => (
            <HomeProductCard
              key={item.id}
              product={item}
              onAddToCart={onAddToCart}
              onOpenProduct={onOpenProduct}
            />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "36px" }}>
          <button
            type="button"
            className="btn-dark"
            onClick={() => onSelectCategory("All Pieces")}
          >
            Explore All {PRODUCTS.length} Candles →
          </button>
        </div>
      </section>
    </main>
  );
}
