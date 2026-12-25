import React from "react";
import "./Footer.css";

export default function Footer({ onSelectCategory }) {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <h4>JANNAH CANDLE VIBES</h4>
          <p>
            Small-batch candles, festive diyas, and handcrafted floral bouquets
            made to glow.
          </p>
        </div>

        <div>
          <h4>Collections</h4>
          <button
            type="button"
            onClick={() => onSelectCategory("All Pieces")}
          >
            Shop All
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory("Diya Collection")}
          >
            Diya Collection
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory("Flower Bouquets")}
          >
            Flower Bouquets
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory("Jar Candles")}
          >
            Jar Candles
          </button>
        </div>

        <div>
          <h4>Stay Close</h4>
          <a
            href="https://whatsapp.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp: +91 91525 52854
          </a>
          <p>Custom wedding & party return gifts available.</p>
        </div>
      </div>

      <div className="footer-copy">
        <span>© {new Date().getFullYear()} Jannah Candle Vibes</span>
        <span>Made with warmth in India.</span>
      </div>
    </footer>
  );
}
