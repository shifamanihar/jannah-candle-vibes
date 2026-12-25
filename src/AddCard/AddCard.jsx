import React, { useState } from "react";
import "./AddCard.css";

export default function AddCard({
  cart,
  onUpdateQty,
  onRemoveItem,
  onContinueShopping,
}) {
  const [customerName, setCustomerName] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleWhatsAppCheckout = () => {
    if (cart.length === 0) return;

    const origin = window.location.origin;

    const itemDetails = cart.map((item, index) => {
      const fullImageUrl = origin + item.image;
      return (
        index +
        1 +
        ". *" +
        item.name +
        "*\n" +
        "   • Shade/Option: " +
        item.variantName +
        "\n" +
        "   • Qty: " +
        item.qty +
        " × ₹" +
        item.price +
        " = *₹" +
        item.price * item.qty +
        "*\n" +
        "   • Product Photo: " +
        fullImageUrl
      );
    });

    const messageLines = [
      "🕯️ *NEW ORDER — JANNAH CANDLE VIBES* 🕯️",
      "--------------------------------",
      ...itemDetails,
      "--------------------------------",
      "*Order Subtotal:* ₹" + subtotal,
      "*Delivery:* To be confirmed on WhatsApp",
      customerName ? "*Customer Name:* " + customerName : "",
      deliveryAddress ? "*Delivery Address:* " + deliveryAddress : "",
      "",
      "Hi! Please confirm my order availability & payment details.",
    ].filter(Boolean);

    const url = new URL("https://whatsapp.com");
    url.searchParams.set("phone", "919152552854");
    url.searchParams.set("text", messageLines.join("\n"));

    window.open(url.toString(), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="cart-page">
      <span className="cart-eyebrow">— YOUR LITTLE COLLECTION</span>
      <h1 className="cart-heading">
        Ready when <em>you are.</em>
      </h1>

      {cart.length === 0 ? (
        <div style={{ padding: "48px 0", borderTop: "1px solid var(--border)" }}>
          <p
            style={{
              color: "var(--text-muted)",
              marginBottom: "20px",
              fontSize: "1.05rem",
            }}
          >
            Your bag is currently empty. Add your favourite handcrafted candles
            to place an order.
          </p>
          <button
            type="button"
            className="btn-dark"
            onClick={onContinueShopping}
          >
            ← Explore Collection
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items-col">
            {cart.map((item) => (
              <div key={item.key} className="cart-row">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-row-img"
                />

                <div>
                  <h3 className="cart-row-title">{item.name}</h3>
                  <p className="cart-row-meta">
                    Shade: <strong>{item.variantName}</strong> • ₹{item.price}{" "}
                    each
                  </p>
                </div>

                <div className="cart-row-controls">
                  <div className="cart-qty-pill">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, -1)}
                    >
                      -
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.key, 1)}
                    >
                      +
                    </button>
                  </div>

                  <span className="cart-row-total">
                    ₹{item.price * item.qty}
                  </span>

                  <button
                    type="button"
                    className="remove-link"
                    onClick={() => onRemoveItem(item.key)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div>
              <button
                type="button"
                className="continue-btn"
                onClick={onContinueShopping}
              >
                ← CONTINUE SHOPPING
              </button>
            </div>
          </div>

          <div className="order-summary-card">
            <h2>Your order</h2>

            <div className="summary-line">
              <span>Subtotal</span>
              <span style={{ fontWeight: 600, color: "var(--text-dark)" }}>
                ₹{subtotal}
              </span>
            </div>

            <div className="summary-line">
              <span>Delivery</span>
              <span>Confirmed on WhatsApp</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="guest-fields">
              <input
                type="text"
                placeholder="Your Name (optional)"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Delivery City / Area (optional)"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="whatsapp-checkout-btn"
              onClick={handleWhatsAppCheckout}
            >
              <span>PROCEED TO WHATSAPP CHECKOUT</span>
              <span>→</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
