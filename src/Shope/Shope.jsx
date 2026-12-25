import React, { useState, useMemo, useEffect } from "react";
import "./Shope.css";
import { PRODUCTS, CATEGORIES } from "../data/productsData";

function ShopCard({ product, onSelectProduct, onAddToCart }) {
  const [idx, setIdx] = useState(0);
  const current = product.variants[idx] || product.variants[0];

  return (
    <div className="candle-card">
      <div className="candle-thumb" onClick={() => onSelectProduct(product, idx)}>
        {product.badge && <span className="candle-tag">{product.badge}</span>}
        <img src={current.image} alt={product.name} loading="lazy" />
      </div>
      <div className="candle-info">
        <span className="candle-cat">{product.category}</span>
        <h3 className="candle-name" onClick={() => onSelectProduct(product, idx)}>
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

export default function Shope({
  selectedCategory,
  setSelectedCategory,
  selectedProduct,
  setSelectedProduct,
  onAddToCart,
  onBuyNow,
}) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [variantIdx, setVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (selectedProduct) {
      setVariantIdx(selectedProduct.initialIdx || 0);
      setQty(1);
    }
  }, [selectedProduct]);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === "All Pieces" || p.category === selectedCategory;
      const searchMatch = p.name.toLowerCase().includes(search.toLowerCase());
      return catMatch && searchMatch;
    });
    if (sortBy === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "high") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [selectedCategory, search, sortBy]);

  // Single Product Detail View (Matches your screenshot)
  if (selectedProduct) {
    const product = selectedProduct.product;
    const activeVariant = product.variants[variantIdx] || product.variants[0];

    return (
      <section className="detail-view">
        <button
          type="button"
          className="back-link"
          onClick={() => setSelectedProduct(null)}
        >
          ← BACK TO COLLECTION
        </button>

        <div className="detail-grid">
          <div className="thumb-column">
            {product.variants.map((v, i) => (
              <button
                key={v.name}
                type="button"
                className={`thumb-btn ${variantIdx === i ? "active" : ""}`}
                onClick={() => setVariantIdx(i)}
              >
                <img src={v.image} alt={v.name} />
              </button>
            ))}
          </div>

          <div className="detail-main-img">
            <img src={activeVariant.image} alt={product.name} />
          </div>

          <div className="detail-info">
            <span className="detail-cat">— {product.category}</span>
            <h1 className="detail-title">{product.name}</h1>
            <p className="detail-desc">{product.description}</p>
            <div className="detail-price">₹{product.price}</div>

            {product.variants.length > 1 && (
              <div>
                <div style={{ fontSize: "0.84rem", fontWeight: 600, marginBottom: "8px" }}>
                  Colour: {activeVariant.name}
                </div>
                <div className="swatches-list">
                  {product.variants.map((v, i) => (
                    <button
                      key={v.name}
                      type="button"
                      className={`color-dot ${variantIdx === i ? "selected" : ""}`}
                      style={{ backgroundColor: v.hex }}
                      onClick={() => setVariantIdx(i)}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="detail-actions">
              <div className="qty-box">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                  -
                </button>
                <span>{qty}</span>
                <button type="button" onClick={() => setQty((q) => q + 1)}>
                  +
                </button>
              </div>

              <button
                type="button"
                className="btn-bag-rect"
                onClick={() => onAddToCart(product, activeVariant, qty)}
              >
                ADD TO BAG 🛍️
              </button>

              <button
                type="button"
                className="btn-buy-rect"
                onClick={() => onBuyNow(product, activeVariant, qty)}
              >
                BUY NOW
              </button>
            </div>

            <p className="guest-note">
              Guest checkout is simple: tell us where to deliver, then confirm your order with us on WhatsApp.
            </p>
          </div>
        </div>
      </section>
    );
  }

  // Full Collection Grid View
  return (
    <section className="shop-wrapper">
      <div className="shop-header">
        <span className="detail-cat">{PRODUCTS.length} LITTLE DELIGHTS</span>
        <h1>The collection</h1>
        <p style={{ color: "var(--text-muted)" }}>
          Small-batch pieces made to mark the little moments that matter.
        </p>
      </div>

      <div className="shop-toolbar">
        <div className="filter-pills">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="shop-inputs">
          <input
            type="text"
            placeholder="Search pieces..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="featured">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="shop-grid">
        {filtered.map((product) => (
          <ShopCard
            key={product.id}
            product={product}
            onSelectProduct={(prod, idx) =>
              setSelectedProduct({ product: prod, initialIdx: idx })
            }
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}
