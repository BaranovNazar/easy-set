import React from "react";
import "./Settings.css";

// Иконка стрелки для кнопок
import arrowIcon from "../../icons/Arrow.png";

const Settings = () => {
  return (
    <div className="preferences-page">
      <div className="pref-card">

        {/* --- Главный заголовок --- */}
        <div className="pref-header-main">
          <h2 className="pref-main-title">Settings</h2>
        </div>

        {/* --- Sign-in and Security --- */}
        <div className="pref-section">
          <h3 className="pref-subtitle">Sign-in and security</h3>
          <p className="pref-text">
            Keep your account safe with a secure password and by signing out of devices you're not actively using.
          </p>

          {/* Кнопки */}
          <div className="settings-buttons">
            <button className="settings-btn">
              <span>Email</span>
              <img src={arrowIcon} alt="Arrow" className="settings-arrow" />
            </button>
            <button className="settings-btn">
              <span>Change Password</span>
              <img src={arrowIcon} alt="Arrow" className="settings-arrow" />
            </button>
            <button className="settings-btn">
              <span>Connected Device</span>
              <img src={arrowIcon} alt="Arrow" className="settings-arrow" />
            </button>
          </div>
        </div>

        {/* --- Account Management --- */}
        <div className="pref-section">
          <h3 className="pref-subtitle">Account management</h3>
          <p className="pref-text">
            Control other options to manage your data, like deleting your account.
          </p>

          <div className="settings-buttons">
            <button className="settings-btn">
              <span>Data Control</span>
              <img src={arrowIcon} alt="Arrow" className="settings-arrow" />
            </button>
          </div>

          {/* Delete account */}
          <button className="delete-account-btn">Delete Account</button>
        </div>

      </div>
    </div>
  );
};

export default Settings;
