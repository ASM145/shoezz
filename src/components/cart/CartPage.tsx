import React, { useState, useEffect } from "react";
import CartItem from "./CartItem";
import "../cart/Cart.css";
import { CartItemType } from "../../type";
import { cartApi } from "../../api/api";

const CartPage: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItemType[]>([
    // Sample item
    {
      id: 999,
      name: "Sample Shoe",
      price: 59.99,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeQPBD4Jpbr_3T933JqTLnanqxQSr1sBM1vQ&s",
      quantity: 1,
    },
  ]);
  const [total, setTotal] = useState<number>(59.99);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  // Fetch cart items from API (if available)
  const fetchCartItems = async () => {
    try {
      setLoading(true);
      const items = await cartApi.getCartItems();
      if (items.length > 0) setCartItems(items);
    } catch (err: any) {
      // Instead of showing error, keep sample item
      console.warn("Cart API not available yet:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCartItems();
  }, []);

  useEffect(() => {
    const newTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotal(newTotal);
  }, [cartItems]);

  const handleQuantityChange = async (id: number, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
    try {
      await cartApi.updateCartItem(id, quantity);
    } catch (err: any) {
      console.warn("Update cart API not available yet:", err.message);
    }
  };

  const handleRemoveItem = async (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    try {
      await cartApi.removeCartItem(id);
    } catch (err: any) {
      console.warn("Remove cart API not available yet:", err.message);
    }
  };

  if (loading) return <p className="cart-loading">Loading cart...</p>;

  return (
    <div className="cart-container">
      <h1>Your Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onQuantityChange={handleQuantityChange}
                onRemove={handleRemoveItem}
              />
            ))}
          </div>
          <div className="cart-summary">
            <h2>Total: ${total.toFixed(2)}</h2>
            <button className="checkout-button">Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
