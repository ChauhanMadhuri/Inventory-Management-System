import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [discountAmount, setDiscountAmount] = useState(0);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Add Item to Cart
  const addToCart = (product, quantity = 1) => {
    const productId = product._id || product.id;
    const availableStock = product.stock !== undefined ? product.stock : 999;

    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === productId);

      if (existing) {
        const newQty = existing.quantity + quantity;
        if (newQty > availableStock) {
          alert(`Cannot add more. Only ${availableStock} units available in stock.`);
          return prevItems;
        }
        return prevItems.map((item) =>
          item.id === productId ? { ...item, quantity: newQty } : item
        );
      } else {
        if (quantity > availableStock) {
          alert(`Only ${availableStock} units available in stock.`);
          return prevItems;
        }
        return [
          ...prevItems,
          {
            id: productId,
            name: product.name,
            price: Number(product.price) || 0,
            originalPrice: Number(product.originalPrice) || 0,
            image: product.image || "",
            stock: availableStock,
            category:
              typeof product.category === "object"
                ? product.category?.name
                : product.category || "",
            quantity
          }
        ];
      }
    });
  };

  // Remove Item
  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  // Update Quantity
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === productId) {
          if (quantity > item.stock) {
            alert(`Maximum available stock is ${item.stock}`);
            return { ...item, quantity: item.stock };
          }
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  // Clear Cart
  const clearCart = () => {
    setCartItems([]);
    setAppliedCoupon(null);
    setDiscountAmount(0);
    localStorage.removeItem("cart");
  };

  // Apply Coupon
  const applyCoupon = (coupon, discount) => {
    setAppliedCoupon(coupon);
    setDiscountAmount(discount);
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setDiscountAmount(0);
  };

  // Totals calculations
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  // Free delivery over 999
  const shippingCharge = subtotal > 999 || subtotal === 0 ? 0 : 99;
  const finalTotal = Math.max(0, subtotal + shippingCharge - discountAmount);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        shippingCharge,
        discountAmount,
        finalTotal,
        appliedCoupon,
        applyCoupon,
        removeCoupon
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

export default CartContext;
