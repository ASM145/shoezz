/*import React, { useState, useEffect } from "react";
import CartItem from "./CartItem";
import "../cart/Cart.css";  // Make sure to use the CSS below
import { CartItemType } from "../../type";

const CartPage: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItemType[]>([
    {
      id: 999,
      name: "Sample Shoe",
      price: 59.99,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeQPBD4Jpbr_3T933JqTLnanqxQSr1sBM1vQ&s",
      quantity: 1,
    },
     {
      id: 1000,
      name: "Sample Shoe",
      price: 59.99,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeQPBD4Jpbr_3T933JqTLnanqxQSr1sBM1vQ&s",
      quantity: 1,
    },
     {
      id: 1001,
      name: "Sample Shoe",
      price: 59.99,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeQPBD4Jpbr_3T933JqTLnanqxQSr1sBM1vQ&s",
      quantity: 1,
    },
     {
      id: 1002,
      name: "Sample Shoe",
      price: 59.99,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeQPBD4Jpbr_3T933JqTLnanqxQSr1sBM1vQ&s",
      quantity: 1,
    },
     {
      id: 1003,
      name: "Sample Shoe",
      price: 59.99,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeQPBD4Jpbr_3T933JqTLnanqxQSr1sBM1vQ&s",
      quantity: 1,
    },
     {
      id: 1004,
      name: "Sample Shoe",
      price: 59.99,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeQPBD4Jpbr_3T933JqTLnanqxQSr1sBM1vQ&s",
      quantity: 1,
    }
  ]);
  const [total, setTotal] = useState<number>(59.99);

  useEffect(() => {
    const newTotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotal(newTotal);
  }, [cartItems]);

  const handleQuantityChange = (id: number, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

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

export default CartPage;*/

export {};
