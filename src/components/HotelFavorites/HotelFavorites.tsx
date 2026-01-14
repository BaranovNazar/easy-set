import React from 'react';
import './HotelFavorites.css';
import { useNavigate } from 'react-router-dom';
import appstore from '../../images/appstore.gif';
import googleplay from '../../images/googleplay.gif';
import appstore2 from '../../images/appstore2.png';
import googleplay2 from '../../images/googleplay2.png';

import hotelf1 from '../../images/hotelf1.jpg'
import hotelf2 from '../../images/hotelf2.jpg'
import hotelf3 from '../../images/hotelf3.jpg'
import hotelf4 from '../../images/hotelf4.jpg'
import hotelf5 from '../../images/hotelf5.jpg'

const HotelFavorites = () => {
  const navigate = useNavigate();
  const favoriteHotels = [
    {
      id: 1,
      name: "Radisson Blu",
      location: "Located In Downtown, 500m Distance to Shore",
      price: "$125",
      discount: "12% Off",
      taxes: "Includes Taxes And Charges",
      sustainability: "Trip Sustainable Level, 5",
      availability: "We Have 8 Left At 12% Off",
      image: hotelf1
    },
    {
      id: 2,
      name: "Grand Hotel",
      location: "City Center, 200m from Central Station",
      price: "$145",
      discount: "15% Off",
      taxes: "Includes Taxes And Charges",
      sustainability: "Trip Sustainable Level, 4",
      availability: "We Have 5 Left At 15% Off",
      image: hotelf2
    },
    {
      id: 3,
      name: "Seaside Resort",
      location: "Beachfront, Direct Beach Access",
      price: "$180",
      discount: "10% Off",
      taxes: "Includes Taxes And Charges",
      sustainability: "Trip Sustainable Level, 3",
      availability: "We Have 3 Left At 10% Off",
      image: hotelf3
    },
    {
      id: 4,
      name: "Mountain Lodge",
      location: "Mountain View, 1km from Ski Resort",
      price: "$160",
      discount: "8% Off",
      taxes: "Includes Taxes And Charges",
      sustainability: "Trip Sustainable Level, 4",
      availability: "We Have 6 Left At 8% Off",
      image: hotelf4
    },
    {
      id: 5,
      name: "City Inn",
      location: "Downtown, 300m from Shopping District",
      price: "$110",
      discount: "5% Off",
      taxes: "Includes Taxes And Charges",
      sustainability: "Trip Sustainable Level, 3",
      availability: "We Have 10 Left At 5% Off",
      image: hotelf5
    }
  ];

  return (
    <div className="favorites-container">
      {/* Main Content */}
      <main className="favorites-main">
        <div className="favorites-hero">
          <div className="favorites-hero-content">
            <h1 className="favorites-title">Hotel Favorites</h1>
          </div>
        </div>
        
        {/* Hotels Grid Section */}
        <section className="favorites-hotels-section">
          <div className="favorites-container-wrapper">
            <div className="favorites-hotels-grid">
              {favoriteHotels.map((hotel) => (
                <div key={hotel.id} className="triangle-hotel-card">
                  {/* Left side - Image */}
                  <div className="triangle-image-section">
                    <img 
                      src={hotel.image} 
                      alt={hotel.name}
                      className="triangle-hotel-img"
                    />
                  </div>
                  
                  {/* Right side - Info */}
                  <div className="triangle-info-section">
                    <h3 className="triangle-hotel-name">{hotel.name}</h3>
                    <p className="triangle-hotel-location">{hotel.location}</p>
                    
                    <div className="triangle-price-section">
                      <span className="triangle-price">{hotel.price}</span>
                      <span className="triangle-discount-text">{hotel.discount}</span>
                    </div>
                    
                    <p className="triangle-taxes">{hotel.taxes}</p>
                    <p className="triangle-sustainability">{hotel.sustainability}</p>
                    <p className="triangle-availability">{hotel.availability}</p>
                    
                    <button className="triangle-availability-btn" onClick={() => navigate('/hoteldetails')}>
                      See Availability
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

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
      </main>
    </div>
  );
};

export default HotelFavorites;