import React from "react";
import "./Error404.css";
import returnIcon from "../../icons/return.png";
import errorImage from "../../images/infront.png"; // поправь путь если нужно

const Error404 = () => {
  return (
    <div className="error-wrapper">
      <div className="error-image-container">
        <img src={errorImage} alt="Not found" className="error-image" />

        {/* Кнопка поверх изображения */}
        <button
          className="return-btn-overlay"
          onClick={() => (window.location.href = "/")}
        >
          <img src={returnIcon} alt="return" className="return-icon" />
          Return to Home Page
        </button>
      </div>
    </div>
  );
};

export default Error404;
