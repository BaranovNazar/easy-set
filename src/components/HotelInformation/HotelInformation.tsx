import React, { useState } from 'react';
import './HotelInformation.css';
import { useNavigate } from 'react-router-dom';
import hi1 from '../../images/hi-1.jpg'
import hi2 from '../../images/hi-2.jpg'
import hi3 from '../../images/hi-3.jpg'
import hi4 from '../../images/hi-4.jpg'

import loc from '../../icons/location_on.png'
import tea from '../../icons/tea-drink.png'
import wifi from '../../icons/wifi.png'
import parking from '../../icons/parking.png'
import cat from '../../icons/cat.png'
import clothes from '../../icons/clothes-crew-neck.png'
import x from '../../icons/handle-x.png'
import ball from '../../icons/play-basketball.png'
import plus from '../../icons/plus.png'
import clean from '../../icons/hotel-please-clean.png'
import check from '../../icons/check.png'
import usp from '../../images/user-photo.jpg'

import appstore from '../../images/appstore.gif';
import googleplay from '../../images/googleplay.gif';
import appstore2 from '../../images/appstore2.png';
import googleplay2 from '../../images/googleplay2.png';


const HotelInformation = () => {
  const navigate = useNavigate();
  const [flightChecked, setFlightChecked] = useState(false);
  const [taxiChecked, setTaxiChecked] = useState(false);
  const [roomsClose, setRoomsClose] = useState(false);
  const [saveCard, setSaveCard] = useState(false);
  const [cardInfo, setCardInfo] = useState({
    name: 'Anna Carinna',
    number: '',
    expDate: '',
    cvc: ''
  });

  const handleCardChange = (field, value) => {
    setCardInfo(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="hi-hotel-information">
      <div className="hi-container">
        <div className="hi-main-content">
          {/* Left Column - Hotel Info, Booking Details & Payment Info */}
          <div className="hi-left-column">
            {/* Hotel Images Section */}
            <div className="hi-hotel-images-section">
              <div className="hi-hotel-main-info">
                <h1 className="hi-hotel-title">First Hotel G</h1>
                <p className="hi-hotel-subtitle">Modern Hotel at Gothenburg Central Station</p>
                <div className="hi-hotel-rating">
                  <div className="hi-rating-right">
                    <span className="hi-rating-text">More than 4,325 Review</span>
                    <div className="hi-rating-progress">
                      <div className="hi-progress-bar">
                        <div className="hi-progress-fill" style={{ width: '90%' }}></div>
                      </div>
                    </div>
                  </div>
                  <div className="hi-rating-left">
                    <span className="hi-rating-score">9.2</span>
                  </div>
                </div>
              </div>

              <div className="hi-images-container">
                <div className="hi-image-grid">
                  <div className="hi-hotel-image-small">
                    <img src={hi1} alt="alt1"></img>
                  </div>
                  <div className="hi-hotel-image-small">
                    <img src={hi2} alt="alt2"></img>
                  </div>
                  <div className="hi-hotel-image-small">
                    <img src={hi3} alt="alt3"></img>
                  </div>
                  <div className="hi-hotel-image-small">
                    <img src={hi4} alt="alt4"></img>
                  </div>
                </div>

                <div className="hi-hotel-info-details">
                  {/* Location Information */}
                  <div className="hi-location-info-section">
                    <h3 className="hi-info-title"><img src={loc} alt="loc"></img>Location Information</h3>
                    <div className="hi-details-list">
                  <div className="hi-detail-item">
                    <span className="hi-dot">•</span>
                    <span className="hi-detail-text">0 m to City Centre</span>
                  </div>
                  <div className="hi-detail-item">
                    <span className="hi-dot">•</span>
                     <span className="hi-detail-text">24 km to Landvetter Airport</span>
                  </div>
                      <div className="hi-detail-item">
                    <span className="hi-dot">•</span>
                     <span className="hi-detail-text">2,5 km to Liseberg Amusment Park</span>
                  </div>
                        <div className="hi-detail-item">
                    <span className="hi-dot">•</span>
                     <span className="hi-detail-text">0 m to Gothenburg Central Station</span>
                  </div>
                </div>
                  </div>

                  {/* Amenities */}
                  <div className="hi-amenities-section">
                    <div className="hi-amenities-list">
                       <div className="hi-amenity-item">
                        <img src={tea} alt="tea" className="hi-amenity-icon"></img>
                        <span className="hi-amenity-text">Breakfast Included</span>
                      </div>
                      <div className="hi-amenity-item">
                        <img src={wifi} alt="wifi" className="hi-amenity-icon"></img>
                        <span className="hi-amenity-text">Free WI-FI</span>
                      </div>
                      <div className="hi-amenity-item">
                        <img src={parking} alt="parking" className='hi-amenity-icon'></img>
                        <span className="hi-amenity-text">Free Parking</span>
                      </div>
                      <div className="hi-amenity-item">
                        <img src={cat} alt="cat" className='hi-amenity-icon'></img>
                        <span className="hi-amenity-text">Pets are Welcome</span>
                      </div>
                      <div className="hi-amenity-item">
                        <img src={clothes} alt="clothes" className='hi-amenity-icon'></img>
                        <span className="hi-amenity-text">Free laundry service</span>
                      </div>
                      <div className="hi-amenity-item">
                        <img src={x} alt="x" className='hi-amenity-icon'></img>
                        <span className="hi-amenity-text">No smoking</span>
                      </div>
                      <div className="hi-amenity-item">
                        <img src={ball} alt="ball" className='hi-amenity-icon'></img>
                        <span className="hi-amenity-text">Free Entrance Exercise Centre</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Your Booking Details Section */}
            <div className="hi-booking-details-container">
              <h2 className="hi-section-title">Your Booking Details</h2>
              
              <div className="hi-booking-dates">
                <div className="hi-date-box hi-check-in">
                  <div className="hi-date-label">Check - In</div>
                  <div className="hi-date-value">2 August 2023</div>
                </div>
                <div className="hi-date-box hi-check-out">
                  <div className="hi-date-label">Check - Out</div>
                  <div className="hi-date-value">6 August 2023</div>
                </div>
              </div>

              <div className="hi-stay-details">
                <div className="hi-details-list">
                  <div className="hi-detail-item">
                    <span className="hi-dot">•</span>
                    <span className="hi-detail-text">You Will Stay 4 Nights</span>
                  </div>
                  <div className="hi-detail-item">
                    <span className="hi-dot">•</span>
                     <span className="hi-detail-text">You Selected 2 Rooms For :</span>
                  </div>
                        <div className="hi-detail-item">
                    <span className="hi-dot">•</span>
                     <span className="hi-detail-text">2 Adults</span>
                  </div>
                        <div className="hi-detail-item">
                    <span className="hi-dot">•</span>
                     <span className="hi-detail-text">3 Children (12 ,7 and 5 Years Old)</span>
                  </div>
                        <div className="hi-detail-item">
                    <span className="hi-dot">•</span>
                     <span className="hi-detail-text">0 Infant</span>
                  </div>
                </div>
              </div>

              <div className="hi-room-info-section">
                <h3 className="hi-room-title">The Room : Superior Twin Room</h3>
                
                <div className="hi-room-specs">
  <div className="hi-spec-item">
    <div className="hi-spec-row">
      <img src={plus} alt="plus" className="hi-amenity-icon"></img>
      <span className="hi-spec-label">
        Guest Number <span className="hi-spec-value">2 adult</span>
      </span>
    </div>
    <div className="hi-spec-row">
      <img src={clean} alt="clean" className='hi-amenity-icon'></img>
      <span className="hi-spec-label2">
        Cleanliness Rooms Rate <span className="hi-small-rating">8.9</span>
      </span>
      <div className="hi-rating-small"></div>
    </div>
  </div>
</div>

                {/* Hotel Features - зеленые теги */}
                <div className="hi-hotel-features">
                  <div className="hi-feature-tag">
                    18 M²
                  </div>
                  <div className="hi-feature-tag">
                    City Center
                  </div>
                  <div className="hi-feature-tag">
                    Next To Forest
                  </div>
                </div>

                {/* Room Amenities */}
                <div className="hi-room-amenities">
                  <div className="hi-amenity-tag">
                    En-suite bath room
                  </div>
                  <div className="hi-amenity-tag-tv">
                    Flat-screen TV
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Information Section - теперь в левой колонке */}
            <div className="hi-payment-section">
              <h2 className="hi-payment-title">Payment Information</h2>
              
              <div className="hi-price-summary">
                <h3 className="hi-summary-title">Your Price Summary</h3>
                
                <div className="hi-price-row">
                  <span className="hi-price-label">Original Price</span>
                  <span className="hi-price-value">$960</span>
                  <span className="hi-price-period">4 Nights</span>
                </div>
                
                <div className="hi-price-row">
                  <span className="hi-price-label">EasySet24 Loyalty Discount 4 %</span>
                  <span className='hi-text-100'>$100</span> 
                  <span className="hi-discount-value">Discount</span>
                </div>
                
                <div className="hi-total-amount">
                  <span className="hi-total-label">Total Amount For Payment</span>
                  <span className="hi-total-value">$860</span>
                </div>
              </div>
              
              <div className="hi-cancellation-policy">
                <h3 className="hi-cancellation-title">Cancellation Policy</h3>
                <div className="hi-cancellation-info">
                  <div className="hi-cancellation-badge">
                    <img src={check} alt="check" className="hi-badge-icon"></img>
                    <span className="hi-badge-text">Free Cancellation</span>
                    
                  </div>
                  <div className='hi-cancellation-text'>Cancel /Rebook No Later Than 24 Hours Before, Otherwise You Pay 80% Of The Cost.</div>
                  <div className="hi-cancellation-badge">
                    <span className="hi-cancellation-title">Pay Part Now, Part Later</span>
                  </div>
                  <div className='hi-cancellation-text'>Pay $200 Now, And The Rest 
                    Will Be Automatically Charged
                    To The Same Payment Method On August 27, 2023.
                    No Extra Fees.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Enter Your Information & Add To Your Stay & Bank Card Info */}
          <div className="hi-right-column">
            {/* Enter Your Information Section */}
            <div className="hi-enter-info-section">
              {/* User Header */}
              <div className="hi-user-header">
                <img src={usp} alt="photo" className="hi-user-avatar"></img>
                <div className="hi-user-info">
                  <h3 className="hi-user-name">Anna Carinna</h3>
                  <p className="hi-user-email">Easyest24@Gmail.Com</p>
                </div>
                <button className="hi-check-history-btn">Check Your Booking History</button>
              </div>

              <div className="hi-divider"></div>

              {/* Who Are You Booking For */}
              <div className="hi-booking-for-section">
                <h3 className="hi-section-subtitle">Who Are You Booking For?</h3>
                <div className="hi-booking-options">
                  <button className="hi-booking-option hi-option-active">
                    I Am The Main Guest
                  </button>
                  <button className="hi-booking-option">
                    Booking Is For Someone Else
                  </button>
                </div>
              </div>

              <div className="hi-divider"></div>

              {/* Enter Your Information Section */}
              <div className="hi-enter-info-content">
                <h3 className="hi-section-subtitle">Enter Your Information</h3>
                <p className="hi-info-description">
                  Make Sure The Information That You Have Already Written In Your Profile Is Correct.
                </p>
                
                <div className="hi-edit-profile">
                  <span className="hi-edit-icon">✎</span>
                  <span className="hi-edit-text">Edit Profile</span>
                </div>

                <div className="hi-full-name-section">
                  <h4 className="hi-field-title">Full Name</h4>
                  
                  <div className="hi-name-fields">
                    <div className="hi-form-group">
                      <label className="hi-form-label">First name *</label>
                      <input 
                        type="text" 
                        className="hi-form-input" 
                        value="Anna"
                        readOnly
                      />
                    </div>
                    
                    <div className="hi-form-group">
                      <label className="hi-form-label">Middle name</label>
                      <input 
                        type="text" 
                        className="hi-form-input" 
                        placeholder="Optional"
                      />
                    </div>
                    
                    <div className="hi-form-group">
                      <label className="hi-form-label">Last name *</label>
                      <input 
                        type="text" 
                        className="hi-form-input" 
                        value="Carinna"
                        readOnly
                      />
                    </div>
                  </div>
                  
                  <div className="hi-contact-fields">
                    <div className="hi-form-group hi-email-group">
                      <label className="hi-form-label">Email Address</label>
                      <input 
                        type="email" 
                        className="hi-form-input" 
                        value="Easyest24@Gmail.Com"
                        readOnly
                      />
                    </div>
                    
                    <div className="hi-form-group hi-phone-group">
                      <label className="hi-form-label">Phone Number</label>
                      <input 
                        type="tel" 
                        className="hi-form-input" 
                        value="76437888888"
                        readOnly
                      />
                    </div>
                  </div>
                </div>

                {/* If You Need Assistance */}
                <div className="hi-assistance-section">
                  <h3 className="hi-section-subtitle">If You Need Assistance</h3>
                  <p className="hi-assistance-description">
                    Choose An Option Based On Physical Disability Accordingly.
                  </p>
                  
                  <div className="hi-assistance-fields">
                    <div className="hi-form-group hi-dropdown-group">
                      <label className="hi-form-label">Chose An Option</label>
                      <div className="hi-select-wrapper">
                        <select className="hi-form-select">
                          <option>Not Provided</option>
                          <option>Wheelchair Accessible</option>
                          <option>Visual Assistance</option>
                          <option>Hearing Assistance</option>
                          <option>Other Special Requirements</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="hi-form-group hi-country-group">
                      <div className="hi-country-label-group">
                        <label className="hi-form-label">Region /Country</label>
                        <span className="hi-required-label">Country *</span>
                      </div>
                      <div className="hi-select-wrapper">
                        <select className="hi-form-select">
                          <option>Select Country</option>
                          <option>Sweden</option>
                          <option>United States</option>
                          <option>United Kingdom</option>
                          <option>Germany</option>
                          <option>France</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Add To Your Stay Section */}
            <div className="hi-add-stay-section">
              <h2 className="hi-add-stay-title">Add To Your Stay</h2>
              
              {/* Flight Option */}
              <div className="hi-add-option">
                <div className="hi-option-header">
                  <div className="hi-checkbox-container">
                    <input 
                      type="checkbox" 
                      id="flight-checkbox"
                      className="hi-checkbox"
                      checked={flightChecked}
                      onChange={(e) => setFlightChecked(e.target.checked)}
                    />
                    <label htmlFor="flight-checkbox" className="hi-checkbox-label">
                      I Will Need A Flight For My Trip
                    </label>
                  </div>
                </div>
                <p className="hi-option-subtitle">20% Special Offer If You Book A Flight</p>
                <p className="hi-option-description">
                  Flexible Flight Options From Stockholm To Turtive From Stk 766/Round Trip. Finish This Story To Get Flight Recommendations That Match Your Selected Dates.
                </p>
              </div>
              
              <div className="hi-divider"></div>
              
              {/* Taxi Option */}
              <div className="hi-add-option">
                <div className="hi-option-header">
                  <div className="hi-checkbox-container">
                    <input 
                      type="checkbox" 
                      id="taxi-checkbox"
                      className="hi-checkbox"
                      checked={taxiChecked}
                      onChange={(e) => setTaxiChecked(e.target.checked)}
                    />
                    <label htmlFor="taxi-checkbox" className="hi-checkbox-label">
                      Want To Book A Taxi Or Shuttle Ride in Advance?
                    </label>
                  </div>
                </div>
                <p className="hi-option-subtitle">10% Special Offer If You Rent A Taxi</p>
                <p className="hi-option-description">
                  Avoid Surprises...Get From The Airport To Your Accommodation Without A Hitch.
                </p>
              </div>
              
              <div className="hi-divider"></div>
              
              {/* Special Requests */}
              <div className="hi-special-requests">
                <h3 className="hi-section-subtitle">Special Requests</h3>
                <p className="hi-special-notice">
                  Special Requests Can Not Be Guaranteed ... But The Property Will Do Its Best To Meet Your Needs.
                </p>
                <p className="hi-special-notice">
                  You Can Always Make A Special Request After Your Booking is Complete!
                </p>
                
                <div className="hi-special-option">
                  <div className="hi-checkbox-container">
                    <input 
                      type="checkbox" 
                      id="rooms-close-checkbox"
                      className="hi-checkbox"
                      checked={roomsClose}
                      onChange={(e) => setRoomsClose(e.target.checked)}
                    />
                    <label htmlFor="rooms-close-checkbox" className="hi-checkbox-label">
                      I Would Like Rooms Close To Each Other
                    </label>
                  </div>
                </div>
                
                <div className="hi-arrival-info">
                  <h4 className="hi-arrival-title">Your Arrival Time</h4>
                  <p className="hi-arrival-description">
                    Your Rooms Will Be Ready For Check-in Between 15:00 And 23:00
                  </p>
                  <p className="hi-arrival-note">
                    24-Hour Front Desk - Help Wherever You Need It!
                  </p>
                </div>
              </div>
            </div>

            {/* Bank Card Information Section */}
            <div className="hi-bank-card-section">
              <h2 className="hi-bank-card-title">Bank Card Information</h2>
              
              <div className="hi-card-fields-grid">
                {/* Header Labels */}
                <div className="hi-card-label">Full Name On The Card</div>
                <div className="hi-card-label">Card Number</div>
                <div className="hi-card-label">EXP Date</div>
                <div className="hi-card-label">CVC</div>
                
                {/* Input Fields */}
                <div className="hi-card-input-group">
                  <input 
                    type="text" 
                    className="hi-card-input"
                    value={cardInfo.name}
                    onChange={(e) => handleCardChange('name', e.target.value)}
                    placeholder="Anna Carinna"
                  />
                </div>
                
                <div className="hi-card-input-group">
                  <input 
                    type="text" 
                    className="hi-card-input"
                    value={cardInfo.number}
                    onChange={(e) => handleCardChange('number', e.target.value)}
                    placeholder="**** **** **** ****"
                    maxLength="19"
                  />
                </div>
                
                <div className="hi-card-input-group">
                  <input 
                    type="text" 
                    className="hi-card-input"
                    value={cardInfo.expDate}
                    onChange={(e) => handleCardChange('expDate', e.target.value)}
                    placeholder="MM/YY"
                    maxLength="5"
                  />
                </div>
                
                <div className="hi-card-input-group">
                  <input 
                    type="text" 
                    className="hi-card-input"
                    value={cardInfo.cvc}
                    onChange={(e) => handleCardChange('cvc', e.target.value)}
                    placeholder="***"
                    maxLength="3"
                  />
                </div>
              </div>
              
              <div className="hi-card-actions">
                <div className="hi-save-card-option">
                  <div className="hi-checkbox-container">
                    <input 
                      type="checkbox" 
                      id="save-card-checkbox"
                      className="hi-checkbox"
                      checked={saveCard}
                      onChange={(e) => setSaveCard(e.target.checked)}
                    />
                    <label htmlFor="save-card-checkbox" className="hi-checkbox-label">
                      Save In Shortcut
                    </label>
                  </div>
                </div>
                
                <button className="hi-payment-button" onClick={() => navigate('/hotelres')}>
                  Payment
                </button>
              </div>
              
            </div>
          </div>
          
        </div>
      </div>
      <section className="app-section-final">
        <div className="app-container-final">
          <div className="app-content-final">
            <div className="app-text-final">
              <h2 className="app-title-final">Go Further With The EasySet24 App</h2>
              <p className="app-description-final">Enjoy savings on chosen hotels and flights when you book through the EasySet24 website.</p>
              <p className='app-description-final'>Additionally, earn One Key Cash for every booking made through the app.</p>
              <p className="app-security-final">Secured By Europe GTP</p>
            </div>
            <div className="app-buttons-final">
              <div className="buttons-column">
                <div className="app-store-group">
                  <img src={appstore} alt="Download on App Store" className="app-store-btn" />
                  <img src={appstore2} alt="QR Code App Store" className="qr-code" />
                </div>
                <div className="google-play-group">
                  <img src={googleplay} alt="Download on Google Play" className="google-play-btn" />
                  <img src={googleplay2} alt="QR Code Google Play" className="qr-code" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HotelInformation;