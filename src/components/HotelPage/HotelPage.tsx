import React from 'react';
import './HotelPage.css';
import hotel1 from '../../images/hotel1.jpg';
import hotel2 from '../../images/hotel2.jpg';
import hotel3 from '../../images/hotel3.jpg';
import hotel4 from '../../images/hotel4.jpg';
import hotel5 from '../../images/hotel5.jpg';

import appstore from '../../images/appstore.gif';
import googleplay from '../../images/googleplay.gif';
import appstore2 from '../../images/appstore2.png';
import googleplay2 from '../../images/googleplay2.png';

const HotelPage = () => {
  const propertyCards = [
    {
      id: 1,
      name: "Radisson Blu",
      location: "Located In Downton, 500m Distance to Shore",
      amenities: "Breakfast Included",
      details: ["1 Adult, 2 Children", "4 Nights"],
      discount: "12% Off",
      price: "$125",
      taxes: "Includes taxes and charges",
      opportunity: "Experience Unique Opportunity",
      sustainability: ["trip Sustainable Level, 5", "Standard rooms"],
      availability: "We Have 8 Left at 12% off",
      rating: "Very Good",
      reviews: "2.259 Reviews",
      image: hotel1
    },
    {
      id: 2,
      name: "Grand Hotel",
      location: "City Center, 200m from Central Station",
      amenities: "Free WiFi, Pool",
      details: ["2 Adults", "3 Nights"],
      discount: "15% Off",
      price: "$145",
      taxes: "Includes taxes and charges",
      opportunity: "Luxury Experience",
      sustainability: ["trip Sustainable Level, 4", "Deluxe rooms"],
      availability: "We Have 5 Left at 15% off",
      rating: "Excellent",
      reviews: "1.845 Reviews",
      image: hotel2
    },
    {
      id: 3,
      name: "Seaside Resort",
      location: "Beachfront, Direct Beach Access",
      amenities: "All-inclusive",
      details: ["2 Adults, 1 Child", "5 Nights"],
      discount: "10% Off",
      price: "$180",
      taxes: "Includes taxes and charges",
      opportunity: "Premium Beach Experience",
      sustainability: ["trip Sustainable Level, 3", "Ocean View"],
      availability: "We Have 3 Left at 10% off",
      rating: "Very Good",
      reviews: "3.127 Reviews",
      image: hotel3
    },
    {
      id: 4,
      name: "Mountain Lodge",
      location: "Mountain View, 1km from Ski Resort",
      amenities: "Spa Access, Free Parking",
      details: ["2 Adults", "2 Nights"],
      discount: "8% Off",
      price: "$160",
      taxes: "Includes taxes and charges",
      opportunity: "Adventure Package",
      sustainability: ["trip Sustainable Level, 4", "Mountain View Rooms"],
      availability: "We Have 6 Left at 8% off",
      rating: "Excellent",
      reviews: "1.532 Reviews",
      image: hotel4
    },
    {
      id: 5,
      name: "City Inn",
      location: "Downtown, 300m from Shopping District",
      amenities: "Business Center, Gym",
      details: ["1 Adult", "3 Nights"],
      discount: "5% Off",
      price: "$110",
      taxes: "Includes taxes and charges",
      opportunity: "Business Traveler Special",
      sustainability: ["trip Sustainable Level, 3", "Executive rooms"],
      availability: "We Have 10 Left at 5% off",
      rating: "Good",
      reviews: "2.874 Reviews",
      image: hotel5
    }
  ];

  const filterSections = [
    {
      title: "Your Budget for per night",
      type: "slider",
      content: null
    },
    {
      title: "Popular filters",
      type: "checkbox",
      items: ['Breakfast included', 'All-inclusive', 'Free Cancellation', 'Pool', 'Pet friendly']
    },
    {
      title: "Room Facilities",
      type: "checkbox",
      items: ['Own Bathroom', 'Kitchen', 'See View', 'Baby Bed', 'Bathtub']
    },
    {
      title: "Guests Rating",
      type: "checkbox",
      items: ['All', 'Outstanding 9+', 'Very good 8+', 'Good 7+', 'Excellent', 'Poor']
    },
    {
      title: "Bed Type",
      type: "checkbox",
      items: ['Two Single Beds', 'King Beds', 'Baby Cots', 'Double Bed', 'Single Beds']
    },
    {
      title: "Leisure activities",
      type: "checkbox",
      items: ['Sauna', 'Fitness Centre', 'Bar', 'Steam Bath', 'Yoga']
    },
    {
      title: "Travel Sustainability",
      type: "checkbox",
      items: ['Level 2 and Above 1', 'Level and Above 2']
    },
    {
      title: "Accommodation classification",
      type: "checkbox",
      items: ['5 Stars', '4 Stars', '3 Stars']
    },
    {
      title: "Distance from the centre",
      type: "checkbox",
      items: ['Less Than 1 Km', 'Less Than 5 Km', 'Less Than 15 Km']
    }
  ];

  return (
    <div className="accommodation-container">
      <section className="hero-search-section">
        <div className="hero-content">
          <h1>Where Is Your Next Dream Place?</h1>
          <p className="hero-subtitle">Find Exclusive Genius Rewards in Every Corner Of The World!</p>
          <div className="search-form-container">
            <div className="search-form">
              <div className="form-group">
                <label>Place</label>
                <div className="checkbox-field">
                  <input type="checkbox" id="gutenberg" />
                  <label htmlFor="gutenberg">Gutenberg</label>
                </div>
              </div>
              <div className="form-group">
                <label>VIP</label>
                <div className="field-value">Long Lasting</div>
              </div>
              <div className="form-group">
                <label>Passengers - Room Condition</label>
                <div className="field-value">2 Adults - 3 Children | Two Rooms</div>
              </div>
              <div className="form-group">
                <label>Check in - Check Out</label>
                <div className="field-value">18 Dec 2023 - 23 Dec 2023</div>
              </div>
              <button className="search-btn">Search</button>
            </div>
          </div>
        </div>
      </section>

      <section className="accommodation-map-section">
        <div className="accommodation-main-container">
          <div className="accommodation-map-content">
            <div className="accommodation-map-wrapper">
              <div className="accommodation-map">
                <div className="accommodation-map-placeholder">
                  <h3>Gothenburg Map</h3>
                  <p>Google Maps Integration</p>
                </div>
              </div>
            </div>

            <div className="accommodation-info-section">
              <div className="accommodation-sort">
                <div className="accommodation-sort-by">
                  <span>Sort By : </span>
                  <select className="accommodation-sort-select">
                    <option>Our top Picks For Families</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Top Rated</option>
                    <option>Distance</option>
                  </select>
                </div>
              </div>

              <div className="accommodation-location-info">
                <h1 className="accommodation-location-title">Gothenburg</h1>
                <p className="accommodation-properties-count">120 Properties Found</p>
                <p className="accommodation-location-description">
                  travel professionals dedicated to simplifying your travel experience by curating flight 
                  and accommodation services on a user-friendly platform. Committed to quality and assurance. 
                  <span className='accommodation-find-more'>Find More Here...</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="accommodation-filters-section">
        <div className="accommodation-main-container">
          <div className="accommodation-filters-content">
            <div className="accommodation-filters-sidebar">
              <h3 className="accommodation-filters-title">Filter By</h3>
              
              {filterSections.map((section, index) => (
                <div key={index} className="accommodation-filter-section">
                  <h4>{section.title}</h4>
                  {section.type === 'slider' ? (
                    <>
                      <div className="accommodation-slider-container">
                        <input type="range" className="accommodation-price-slider" />
                      </div>
                      <div className="accommodation-price-range">
                        <span>Min Price - Max Price</span>
                      </div>
                    </>
                  ) : (
                    <>
                      {section.items && section.items.map((item, itemIndex) => (
                        <label key={itemIndex} className="accommodation-filter-option">
                          <input type="checkbox" />
                          <span>{item}</span>
                        </label>
                      ))}
                      <button className="accommodation-show-more">Show More</button>
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Property Cards Section */}
            <div className="accommodation-properties-list">
              {propertyCards.map((property) => (
                <div key={property.id} className="accommodation-property-card">
                  <div className="accommodation-property-image">
                    <img 
                      src={property.image} 
                      alt={property.name}
                      className="accommodation-property-img"
                    />
                  </div>
                  <div className="accommodation-property-info">
                    <h3 className="accommodation-property-name">{property.name}</h3>
                    <p className="accommodation-property-location">{property.location}</p>
                    <p className="accommodation-property-amenities">{property.amenities}</p>
                    <div className="accommodation-property-details">
                      {property.details.map((detail, index) => (
                        <span key={index}>{detail}</span>
                      ))}
                    </div>
                    <div className="accommodation-price-section">
                      <span className="accommodation-discount-badge">{property.discount}</span>
                      <span className="accommodation-price">{property.price}</span>
                    </div>
                    <p className="accommodation-taxes">{property.taxes}</p>
                    <p className="accommodation-opportunity">{property.opportunity}</p>
                    <div className="accommodation-sustainability">
                      {property.sustainability.map((item, index) => (
                        <span key={index}>{item}</span>
                      ))}
                    </div>
                    <p className="accommodation-availability">{property.availability}</p>
                    <div className="accommodation-reviews">
                      <span className="accommodation-rating">{property.rating}</span>
                      <span className="accommodation-review-count">{property.reviews}</span>
                    </div>
                    <button className="accommodation-availability-btn">See Availability</button>
                  </div>
                </div>
              ))}
            </div>
            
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
    </div>
  );
};

export default HotelPage;