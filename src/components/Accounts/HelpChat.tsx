import React from "react";
import "./HelpChat.css";

import closeIcon from "../../icons/close-small.png";
import talkBoxIcon from "../../icons/Talk-Box.png";
import expertIcon from "../../icons/Chat-Online-Experts.png";
import expertPicture from "../../icons/Chat-Online-Experts-Pictures.png";
import typingIcon from "../../icons/Talk-Icon.png";
import plusIcon from "../../icons/plus.png";
import sendIcon from "../../icons/Send-Horizental.png";

interface HelpChatProps {
  onClose: () => void;
}

const HelpChat: React.FC<HelpChatProps> = ({ onClose }) => {
  return (
    <div className="chat-window">

      {/* --- HEADER --- */}
      <div className="chat-header">
        <img src={closeIcon} className="chat-header-icon" onClick={onClose} />

        <div className="chat-header-separator" />

        <span className="chat-header-date">Dec 18, 2023</span>

        <div className="chat-header-separator" />

        <img src={talkBoxIcon} className="chat-header-icon" />
      </div>

      {/* --- CHAT BODY --- */}
      <div className="chat-body">

        {/* Message 1 — Martin */}
        <div className="chat-message">
          <img src={expertIcon} className="chat-avatar" />
          <div className="chat-msg-content">
            <div className="chat-msg-name">Martin</div>
            <div className="chat-msg-text">Hello! How can I help you?</div>
          </div>
          <div className="chat-time">10:22 AM</div>
        </div>

        {/* Message 2 — Anna */}
        <div className="chat-message">
          <img src={expertPicture} className="chat-avatar" />
          <div className="chat-msg-content">
            <div className="chat-msg-name">Anna</div>
            <div className="chat-msg-text">I want to Report An Error</div>
          </div>
          <div className="chat-time">10:22 AM</div>
        </div>

        {/* Message 3 — Martin */}
        <div className="chat-message">
          <img src={expertIcon} className="chat-avatar" />
          <div className="chat-msg-content">
            <div className="chat-msg-name">Martin</div>
            <div className="chat-msg-text">Of course, what is the problem?</div>
          </div>
          <div className="chat-time">10:22 AM</div>
        </div>

        {/* Typing indicator */}
        <div className="chat-typing">
          <img src={typingIcon} className="typing-icon" />
        </div>
      </div>

      {/* --- INPUT AREA --- */}
      <div className="chat-input-box">
        <img src={plusIcon} className="chat-input-icon" />

        <span className="chat-input-placeholder">Type a message</span>

        <img src={sendIcon} className="chat-input-icon send" />
      </div>

      <div className="chat-footer-text">Conversation</div>
    </div>
  );
};

export default HelpChat;
