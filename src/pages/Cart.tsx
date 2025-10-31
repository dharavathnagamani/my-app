import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RiDeleteBinLine } from "react-icons/ri";

import { increaseQty, decreaseQty, clearCart } from "../redux/cartSlice";
import type { RootState } from "../redux/store";
import "../styles/Cart.css";
const Cart: React.FC = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h3 className="cart-h3">Product Cart</h3>
        <RiDeleteBinLine
          className="delete-icon"
          onClick={() => dispatch(clearCart())}
        />
      </div>

      {cartItems.length === 0 && (
        <p className="empty-msg">Your cart is empty 🛒</p>
      )}

      {cartItems.map((item) => (
        <div key={item.id} className="cart-card">
            <div>
          <img src={item.image} alt={item.name} className="product-img" />
          </div>
          <div className="product-details">
            <h4>{item.name}</h4>
            <div className="space-between">
            <p className="price">₹{item.price.toLocaleString()}</p>
             <div className="qty-controls">
          <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
        <span>{item.quantity}</span>
           <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
          </div>
          </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cart;
