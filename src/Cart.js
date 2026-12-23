import React, { useState, useEffect, useMemo } from "react";
import "./Cart.css";
import { useNavigate } from "react-router-dom";

const readCartFromStorage = () => {
  try {
    const raw = localStorage.getItem("cart");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Failed to parse cart from localStorage:", err);
    return [];
  }
};

const Cart = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setCart(readCartFromStorage());
  }, []);

  const syncCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const updateQuantity = (indexToUpdate, delta) => {
    const updated = cart
      .map((item, index) => {
        if (index !== indexToUpdate) return item;
        const newQty = (Number(item.quantity) || 1) + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      })
      .filter(Boolean);
    syncCart(updated);
  };

  const removeItem = (indexToRemove) => {
    const updated = cart.filter((_, index) => index !== indexToRemove);
    syncCart(updated);
  };

  const buyNow = (item) => {
    localStorage.setItem("orderedProduct", JSON.stringify(item));
    navigate("/ordersuccess");
  };

  const totalAmount = useMemo(() => {
    return cart.reduce((sum, item) => {
      const rawPrice = String(item.discountedprice || item.price || 0).replace(/,/g, "");
      const price = Number(rawPrice) || 0;
      const qty = Number(item.quantity || 1);
      return sum + price * qty;
    }, 0);
  }, [cart]);

  return (
    <div className="cart-container">
      <div><h2>My Shopping Cart</h2></div>
      <div className="cart_allign">
        {cart.length === 0 ? (
          <h3>Your Cart is Empty</h3>
        ) : (
          <>
            {cart.map((item, index) => {
              const title = item.Name || item.name || "Untitled Product";
              const itemKey = item._id ? `${item._id}-${index}` : index;
              const displayPrice = item.discountedprice || item.price;

              return (
                <div className="cart-item" key={itemKey}>
                  <img src={item.image} />
                  <div>
                    <h3>{title}</h3>
                    {item.price != null && item.price !== "" && <del>₹{item.price}</del>}
                    <h4>₹{displayPrice}</h4>
                    <div className="qty-controls">
                      <button type="button" onClick={() => updateQuantity(index, -1)}>-</button>
                      <span> Qty: {item.quantity || 1} </span>
                      <button type="button" onClick={() => updateQuantity(index, 1)}>+</button>
                    </div>
                  </div>
                  <div className="cart-actions">
                    <button
                      type="button"
                      className="buy-btn"
                      onClick={() => buyNow(item)}
                    >
                      🛒 Buy Now
                    </button> &nbsp;
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => removeItem(index)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}

            <div className="cart-summary">
              <center><h3>Total: ₹{totalAmount}</h3></center>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
