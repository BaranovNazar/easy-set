import React from "react";
import "./Preferences.css";
import flagUk from "../../icons/lang.png";
import dollarIcon from "../../icons/dollar.png";

// Единый блок с тремя секциями: Currency, Language, Accessibility
const PreferencesSections = () => (
  <div className="infor">
    {/* --- Currency --- */}
    <div className="pref-section">
      <div className="pref-header">
        <h3 className="pref-title">Currency</h3>
        <div className="pref-content">
          <div className="currency-box">
            <img src={dollarIcon} alt="Dollar" className="currency-icon" />
            <span className="currency-text">U.S Dollar</span>
            <div className="currency-arrows">
              <span className="arrow">‹</span>
              <span className="arrow">›</span>
            </div>
          </div>
          <span className="edit-btn">Edit</span>
        </div>
      </div>
    </div>

    {/* --- Language --- */}
    <div className="pref-section">
      <div className="pref-header">
        <h3 className="pref-title">Language</h3>
        <div className="pref-content">
          <div className="language-box">
            <img src={flagUk} alt="UK Flag" className="language-flag" />
            <span className="language-text">United Kingdom English</span>
          </div>
          <span className="edit-btn">Edit</span>
        </div>
      </div>
    </div>

    {/* --- Accessibility --- */}
    <div className="pref-section">
      <div className="pref-header">
        <h3 className="pref-title">
          Accessibility <br /> requirements
        </h3>
        <div className="pref-content">
          <p className="accessibility-text">
            Filter out properties that don't meet your needs
          </p>
          <span className="edit-btn">Edit</span>
        </div>
      </div>
    </div>
  </div>
);

const Preferences = () => {
  return (
    <div className="preferences-page">
      <div className="pref-card">
        {/* --- Заголовок --- */}
        <div className="pref-header-main">
          <h2 className="pref-main-title">Preferences</h2>
          <p className="pref-main-subtitle">
            Change your language, currency, and accessibility requirements.
          </p>
        </div>

        {/* Единый блок со всеми настройками */}
        <PreferencesSections />
      </div>
    </div>
  );
};

export default Preferences;