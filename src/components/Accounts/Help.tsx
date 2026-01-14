import React, { useState } from "react";
import "./Help.css";

import HelpChat from "./HelpChat";

// Иконки кнопок
import chatIcon from "../../icons/wechat.png";
import blackHelpIcon from "../../icons/blackhelp.png";
import phoneCallIcon from "../../icons/phone-call.png";
import arrowIcon from "../../icons/Arrow.png";

const Help = () => {
  const [showChat, setShowChat] = useState(false);

  return (
    <div className="preferences-page">
      <div className="pref-card">

        {/* --- Заголовок --- */}
        <div className="pref-header-main">
          <h2 className="pref-main-title">Help</h2>
          <p className="pref-main-subtitle">
            Have questions or feedback for us? We're listening.
          </p>
        </div>

        {/* --- Основной контейнер с кнопками и чатом --- */}
        <div className="help-layout">

          {/* --- Кнопки Help --- */}
          <div className="help-buttons">

            {/* Chat Button */}
            <button className="help-btn" onClick={() => setShowChat(true)}>
              <div className="help-btn-content">
                <img src={chatIcon} alt="Chat" className="help-icon" />
                <span>Chat</span>
              </div>
              <img src={arrowIcon} alt="Arrow" className="help-arrow" />
            </button>

            {/* Visit the help center */}
            <button className="help-btn">
              <div className="help-btn-content">
                <img src={blackHelpIcon} alt="Help Center" className="help-icon" />
                <span>Visit the help center</span>
              </div>
              <img src={arrowIcon} alt="Arrow" className="help-arrow" />
            </button>

            {/* Call Easyset */}
            <button className="help-btn">
              <div className="help-btn-content">
                <img src={phoneCallIcon} alt="Call Easyset" className="help-icon" />
                <span>Call Easyset</span>
              </div>
              <img src={arrowIcon} alt="Arrow" className="help-arrow" />
            </button>

            {/* Feedback */}
            <button className="help-btn">
              <div className="help-btn-content">
                <span>Share your feedback</span>
              </div>
              <img src={arrowIcon} alt="Arrow" className="help-arrow" />
            </button>
          </div>

          {/* --- CHAT WINDOW (справа) --- */}
          {showChat && (
            <div className="help-chat-wrapper">
              <HelpChat onClose={() => setShowChat(false)} />
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default Help;
