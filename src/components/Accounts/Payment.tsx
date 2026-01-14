import React from "react";
import "./Payment.css";

// иконки платёжных систем
import visa from "../../icons/smallvisa.png";
import amex from "../../icons/smallamex.png";
import master from "../../icons/smallmaster.png";
import paypal from "../../icons/smallpaypal.png";

const Payment = () => {
  return (
    <div className="preferences-page">
      <div className="pref-card">

        {/* --- Главный заголовок --- */}
        <div className="pref-header-main-row">
        <div className="pref-header-main">
            <h2 className="pref-main-title">Payment</h2>
            <p className="pref-main-subtitle">
            Securely add or remove payment methods to make it easier when you book.
            </p>
        </div>

        <button className="edit-btn">Edit</button>
        </div>


        {/* --- Payment methods --- */}
        <div className="pref-section">
          <h3 className="pref-title">Payment Methods</h3>
        </div>
        
        <div className="payment-icons-row">
          <img src={visa} className="payment-icon" alt="visa" />
          <img src={amex} className="payment-icon" alt="amex" />
          <img src={master} className="payment-icon" alt="mastercard" />
          <img src={paypal} className="payment-icon" alt="paypal" />
        </div>

        {/* --- Name on card --- */}
        <div className="payment-field-group">
          <label className="payment-label">Name On The Card*</label>
          <input className="payment-input" type="text" />
        </div>

        {/* --- Card Number --- */}
        <div className="payment-field-group">
          <label className="payment-label">Card Number*</label>
          <input className="payment-input" type="text" />
        </div>

        {/* --- Exp date --- */}
        <div className="payment-field-group payment-exp-date">
        <label className="payment-label">Exp date*</label>
        <input className="payment-input" type="text" placeholder="MM/YY" />
        </div>


      </div>
    </div>
  );
};

export default Payment;
