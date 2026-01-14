import React from 'react';
import './HotelReservation.css';
// Импортируем фоновое изображение для билета
import ticketBg from '../../images/bg-res.jpg';

const HotelReservation = () => {
  return (
    <div className="hr-reservation-page">
      <div className="hr-container">
        {/* Confirmation Header */}
        <div className="hr-confirmation-header">
          <h1 className="hr-confirmation-title">
            <span className="hr-confirmation-black">Your Hotel Reservation <span className="hr-confirmed-blue">Confirmed</span></span>
            
          </h1>
          <p className="hr-confirmation-message">
            Contact EasySet24 If You Need To Change in Basic Information With 1385 Booking Number.
          </p>
        </div>

        <div 
          className="hr-ticket-container"
          style={{ 
            backgroundImage: `url(${ticketBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          {/* Ticket Content - ПРОСТО ТЕКСТ БЕЗ СТИЛЕЙ */}
          <div className="hr-ticket-content">
            {/* Верхний левый угол: Booking No. 1385 Details */}
            <div className="hr-booking-number">
              Booking No. 1385 Details
            </div>
            
            {/* Под ним: Check your Information Here ! */}
            <div className="hr-check-info-simple">
              Check your Information Here !
            </div>
            
            {/* Нижний левый угол: Hotel Roles */}
            <div className="hr-hotel-roles-title">
              Hotel Roles
            </div>
            
            {/* Под ним: Check-In и Check-Out */}
            <div className="hr-check-times">
              <div className="hr-check-in-time">
                Check-In At 14:00 Every Day
              </div>
              <div className="hr-check-out-time">
                Check-Out At 12:00, Every Day
              </div>
            </div>
            
            {/* Нижний правый угол: Secure By */}
            <div className="hr-secure-by">
              Secure By EasySet24 Policy-2024
            </div>
          </div>
        </div>

        {/* Stays Table - ОТДЕЛЬНЫЙ БЛОК */}
        <div className="hr-stays-table-container">
          <div className="hr-stays-table">
            {/* Table Header */}
            <div className="hr-table-header">
              <div className="hr-table-cell hr-stays-header">
                <span>Stays</span>
              </div>
              <div className="hr-table-cell hr-checkin-header">
                <span>Check-In</span>
              </div>
              <div className="hr-table-cell hr-checkout-header">
                <span>Check-Out</span>
              </div>
              <div className="hr-table-cell hr-quantity-header">
                <span>Quantity</span>
              </div>
              <div className="hr-table-cell hr-roomtype-header">
                <span>Room Type</span>
              </div>
              <div className="hr-table-cell hr-bedtype-header">
                <span>Bed Type</span>
              </div>
            </div>
            
            {/* Table Body - One Row */}
            <div className="hr-table-body">
              <div className="hr-table-row">
                <div className="hr-table-cell hr-stays-cell">
                  <span>5 Nights</span>
                </div>
                <div className="hr-table-cell hr-checkin-cell">
                  <span>25 Jan 2024</span>
                </div>
                <div className="hr-table-cell hr-checkout-cell">
                  <span>30 Jan 2024</span>
                </div>
                <div className="hr-table-cell hr-quantity-cell">
                  <span>2 Rooms</span>
                </div>
                <div className="hr-table-cell hr-roomtype-cell">
                  <span>Double</span>
                </div>
                <div className="hr-table-cell hr-bedtype-cell">
                  <span>Two Twin</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info - ОТДЕЛЬНЫЙ БЛОК (под таблицей) */}
        <div className="hr-additional-info-container">
          <div className="hr-additional-info">
            <div className="hr-additional-column hr-left-column">
              <div className="hr-guest-info">
                <span className="hr-guest-text">Adults 2, Children 3, Infant 0</span>
              </div>
            </div>
            
            <div className="hr-additional-column hr-center-column">
              <div className="hr-service-info">
                <span className="hr-service-text">Additional services quantity None</span>
              </div>
            </div>
            
            <div className="hr-additional-column hr-right-column">
              <div className="hr-meal-info">
                <span className="hr-meal-text">Meal Plan Allergic</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cancellation Policy Section */}
        <div className="hr-cancellation-section">
          <div className="hr-cancellation-header">
            <h2 className="hr-cancellation-title">Cancelation Policy</h2>
            <div className="hr-pay-attention">
              <span className="hr-pay-attention-icon">⚠</span>
              <span className="hr-pay-attention-text">Pay attention</span>
            </div>
          </div>
          
          <div className="hr-cancellation-content">
            <p className="hr-cancellation-text">
              This booking represents the conclusive step in the hotel reservation process. 
              It is considered final and may only be canceled by the hotel in the event of 
              unforeseen circumstances or natural disasters.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelReservation;