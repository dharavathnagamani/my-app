import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { PiCubeBold } from "react-icons/pi";
import type { RootState } from "../redux/store";
import { removeFromCart } from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";
import logo from "../Images/star.png";
import "../styles/Checkout.css";
import { RiDiscountPercentLine } from "react-icons/ri";
const CheckoutPage: React.FC = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const productTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const serviceTotal = 1800; 
  const tax = 0.18 * (serviceTotal + productTotal);
  const finalTotal = serviceTotal + productTotal + tax;
  const navigate = useNavigate();
  const handleNavigateToHome = () => {
   navigate("/");
  }

  return (
    <div className="checkout-container">
      <h2 className="checkout-title">Order Completion</h2>
      <p className="checkout-sub-title">Booking Summary - APT-001</p>

      <div className="checkout-section">
        <div className="left-card">
          <div className="gap-data">
             <PiCubeBold size={24} color=" #14161A" />
          <h3 className="checkout-section-title">Products Used</h3>
          </div>
         
          {cartItems.map((item) => (
            <div key={item.id} className="checkout-product-card">
              <div className="d-direction">
                <p className="checkout-product-name">{item.name}</p>
                
                 <div className="d-col">
                <div className="checkout-row-data">
                  <span>Quantity</span>
                  <strong>{item.quantity}</strong>
                </div>

                <div className="checkout-row-data">
                  <span>Unit Price</span>
                  <strong>₹{item.price}</strong>
                </div>

                <div className="checkout-row-data">
                  <span>Total</span>
                  <strong>₹{item.price * item.quantity}</strong>
                </div>
                </div>
                </div>
             <div>
              </div>

              <div className="checkout-icon-buttons">
                <div className="d-col-1">
                <FiEdit2 className="checkout-action-icon" />
                <FiTrash2
                  className="checkout-action-buttons"
                  onClick={() => dispatch(removeFromCart(item.id))}
                />
                </div>
                <div>
                <button className="discount-btn">
                  <RiDiscountPercentLine size={24}/> Special Discount
                </button>
                </div>
              </div>
            </div>
          ))}

          <button className="add-extra-btn" onClick={handleNavigateToHome}>+ Add Extra Products</button>
        </div>

        <div className="right-card">
          <div className="bg-color-checkout">
          <h3 className="section-title">Billing Summary</h3>

          <div className="summary-item">
            <span>Service Total</span>
            <p>₹{serviceTotal}</p>
          </div>

          <div className="summary-item">
            <span>Product Total</span>
            <p>₹{productTotal}</p>
          </div>

          <div className="summary-item">
            <span>Order Discount (%)</span>
            <input className="discount-input" defaultValue={0} type="number" />
          </div>

          <div className="summary-item">
            <span>Tax (18%)</span>
            <p>₹{tax.toFixed(2)}</p>
          </div>

          <hr />

          <div className="summary-total">
            <span>Final Total</span>
            <p>₹{finalTotal.toFixed(2)}</p>
          </div>
</div>
          <button className="complete-btn"><img src={logo} alt="logo"/>&nbsp;&nbsp;Complete Payment</button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
