import React, { useState } from "react";
import "./App.css";
import Header from "./Header/Header";
import Home from "./Home/Home";
import Shope from "./Shope/Shope";
import AddCard from "./AddCard/AddCard";
import Footer from "./Footer/Footer";

export default function App() {
  const [activePage, setActivePage] = useState("home"); // "home" | "shop" | "cart"
  const [selectedCategory, setSelectedCategory] = useState("All Pieces");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);

  const handleSelectCategory = (category = "All Pieces") => {
    setSelectedCategory(category);
    setSelectedProduct(null);
    setActivePage("shop");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenProduct = (product, initialIdx = 0) => {
    setSelectedProduct({ product, initialIdx });
    setActivePage("shop");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddToCart = (product, variant, qty = 1) => {
    const key = `${product.id}-${variant.name}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          price: product.price,
          variantName: variant.name,
          image: variant.image,
          qty,
        },
      ];
    });
  };

  const handleBuyNow = (product, variant, qty = 1) => {
    handleAddToCart(product, variant, qty);
    setActivePage("cart");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdateQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header
        activePage={activePage}
        setActivePage={setActivePage}
        onSelectCategory={handleSelectCategory}
        cartCount={totalItems}
      />

      {activePage === "home" && (
        <Home
          onSelectCategory={handleSelectCategory}
          onAddToCart={handleAddToCart}
          onOpenProduct={handleOpenProduct}
        />
      )}

      {activePage === "shop" && (
        <Shope
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedProduct={selectedProduct}
          setSelectedProduct={setSelectedProduct}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
        />
      )}

      {activePage === "cart" && (
        <AddCard
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onContinueShopping={() => handleSelectCategory("All Pieces")}
        />
      )}

      <Footer onSelectCategory={handleSelectCategory} />
    </div>
  );
}
