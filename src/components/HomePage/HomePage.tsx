import React from 'react';
import './HomePage.css';
import backgroundImage from '../../images/Landing Page Banner.png';
import hotel1 from '../../images/Photo1.jpg';
import hotel2 from '../../images/Photo2.jpg';
import hotel3 from '../../images/Photo3.jpg';
import hotel4 from '../../images/Photo4.jpg';
import hotel5 from '../../images/Photo5.jpg';
import hotel6 from '../../images/Photo6.jpg';
import hotel from '../../icons/hotel.png';
import calendar from '../../icons/calendar.png';
import people from '../../icons/people-plus-one.png';
import berlin from '../../images/berlin.jpg';
import paris from '../../images/paris.jpg';
import madrid from '../../images/madrid.jpg';
import barcelona from '../../images/barcelona.jpg';
import rom from '../../images/rom.jpg';
import milan from '../../images/milan.jpg';
import istanbul from '../../images/istanbul.jpg';
import dubai from '../../images/dubai.jpg';
import amesterdam from '../../images/amesterdam.jpg';
import newyork from '../../images/newyork.jpg';
import marollca from '../../images/marollca.jpg';
import teneriffa from '../../images/teneriffa.jpg';
import flight from '../../images/flight.jpg';
import location from '../../images/location.jpg';
import hotelimg from '../../images/hotel.jpg';
import packageimg from '../../images/package.jpg';
import seasonal from '../../images/seasonal.jpg';
import camps from '../../images/camps.jpg';
import backpacking from '../../images/backpacking.jpg';
import hostels from '../../images/Hostels.jpg';
import nexttrip from '../../images/nexttrip.jpg';
import appstore from '../../images/appstore.gif';
import googleplay from '../../images/googleplay.gif';
import appstore2 from '../../images/appstore2.png';
import googleplay2 from '../../images/googleplay2.png';

const HomePage = () => {
  const hotels = [
    { id: 1, image: hotel1, name: "Dead Discover", price: "$199" },
    { id: 2, image: hotel2, name: "Dead Discover", price: "$229" },
    { id: 3, image: hotel3, name: "Dead Discover", price: "$179" },
    { id: 4, image: hotel4, name: "Dead Discover", price: "$259" },
    { id: 5, image: hotel5, name: "Dead Discover", price: "$209" },
    { id: 6, image: hotel6, name: "Dead Discover", price: "$189" }
  ];

  const cities = [
    { name: "Berlin", image: berlin },
    { name: "Paris", image: paris },
    { name: "Madrid", image: madrid },
    { name: "Barcelona", image: barcelona },
    { name: "Rome", image: rom },
    { name: "Milan", image: milan },
    { name: "Istanbul", image: istanbul },
    { name: "Dubai", image: dubai },
    { name: "Amsterdam", image: amesterdam },
    { name: "New York", image: newyork },
    { name: "Marollca", image: marollca },
    { name: "Teneriffa", image: teneriffa }
  ];

  const compareItems = [
    { name: "Flight", image: flight },
    { name: "Location", image: location },
    { name: "Hotel", image: hotelimg },
    { name: "Package", image: packageimg },
    { name: "Seasonal", image: seasonal },
    { name: "Camps", image: camps },
    { name: "Backpacking", image: backpacking },
    { name: "Hostels", image: hostels }
  ];

  return (
    <div className="home-page">
      <section className="hero-section">
        <div 
          className="hero-background"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          <div className="hero-content">
            <div className="hero-text">
              <h1>
                <span className="line1">Discover Your Trip</span>
                <span className="line2">Worldwide !</span>
              </h1>
            </div>
          </div>
        </div>

        <div className="search-form-container">
          <div className="search-form-plain">
            <div className="form-block">
              <div className="block-content">
                <div className="input-with-icon">
                  <img src={hotel} alt="hotel" className="input-icon" />
                  <input type="text" placeholder="Where Are You Going To?" className="destination-input" />
                </div>
              </div>
            </div>

            <div className="form-block">
              <div className="block-content dates-row">
                <div className="input-with-icon">
                  <img src={calendar} alt="calendar" className="input-icon" />
                  <input placeholder="Check in Date" className="date-input" />
                </div>
                <div className="input-with-icon">
                  <img src={calendar} alt="calendar" className="input-icon" />
                  <input placeholder="Check in Date" className="date-input" />
                </div>
              </div>
            </div>

            <div className="form-block">
              <div className="block-content selects-row">
                <div className="input-with-icon">
                  <img src={people} alt="people" className="input-icon" />
                  <select className="select-input">
                    <option>2</option>
                    <option>1</option>
                    <option>3</option>
                    <option>4</option>
                  </select>
                </div>
                <div className="input-with-icon">
                  <img src={people} alt="people" className="input-icon" />
                  <select className="select-input">
                    <option>3</option>
                    <option>0</option>
                    <option>1</option>
                    <option>2</option>
                  </select>
                </div>
                <div className="input-with-icon">
                  <img src={people} alt="people" className="input-icon" />
                  <select className="select-input">
                    <option>1 Room</option>
                    <option>2 Rooms</option>
                    <option>3 Rooms</option>
                  </select>
                </div>
              </div>
            </div>

            <button className="search-btn-plain">Search</button>
          </div>
        </div>

        <section className="special-offers-section">
          <div className="special-offers-container">
            <h2 className="section-title">Special Offers</h2>

            <div className="offers-filters">
              <label className="filter-checkbox">
                <input type="checkbox" className="checkbox-input" />
                <span className="checkmark"></span>
                All
              </label>
              <label className="filter-checkbox">
                <input type="checkbox" className="checkbox-input" />
                <span className="checkmark"></span>
                Hotels
              </label>
              <label className="filter-checkbox">
                <input type="checkbox" className="checkbox-input" />
                <span className="checkmark"></span>
                Flights
              </label>
              <label className="filter-checkbox">
                <input type="checkbox" className="checkbox-input" />
                <span className="checkmark"></span>
                Multi
              </label>
            </div>

            <div className="special-offers-grid">
              {hotels.map((hotel) => (
                <div key={hotel.id} className="special-offer-card">
                  <div className="image-container">
                    <img src={hotel.image} alt={hotel.name} className="special-card-image" />
                    <div className="image-overlay">
                      <span className="overlay-text">Deals discover →</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </section>

      <section className="explore-stays-section">
        <div className="explore-stays-container">
          <h2 className="explore-title">Explore Stays In Trending Destinations</h2>
          <p className="explore-subtitle">Find Hot Stays!</p>
          
          <div className="cities-grid">
            {cities.map((city, index) => (
              <div key={index} className="city-card">
                <div className="city-image-container">
                  <img src={city.image} alt={city.name} className="city-image" />
                  <button className="favorite-btn">♥</button>
                  <div className="image-overlay-bottom">
                    <div className="rating-stars">★★★★★</div>
                    <div className="rating-score">8,2</div>
                  </div>
                </div>
                <div className="city-content">
                  <div className="city-header">
                    <h3 className="city-name">{city.name}</h3>
                    <span className="city-badge">SIDE</span>
                  </div>
                  <div className="city-dates">Wed 25 Jan - Fri 27 Jan</div>
                  <p className="city-description">
                    A tour of the city and its surroundings led by a professional guide...
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="compare-offers-section">
        <div className="compare-offers-container">
          <h2 className="compare-title">Compare The Highest Reviewed Past Offers</h2>
          <p className="compare-subtitle">Browse By Type</p>
          
          <div className="compare-cards-grid">
            {compareItems.map((item, index) => (
              <div key={index} className="compare-card">
                <div className="compare-image-container">
                  <img src={item.image} alt={item.name} className="compare-image" />
                  <button className="favorite-btn">♥</button>
                  <div className="image-overlay-bottom">
                    <div className="rating-stars">★★★★★</div>
                    <div className="rating-score">8,2</div>
                  </div>
                </div>
                <div className="compare-content">
                  <div className="compare-header">
                    <h3 className="compare-name">{item.name}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="inspiration-section">
        <div className="inspiration-container">
          <div className="inspiration-image">
            <img src={nexttrip} alt="Inspiration" className="inspiration-bg" />
            <div className="inspiration-content">
              <div className="inspiration-top">
                <div className="inspiration-left">
                  <h2 className="inspiration-title">Get Inspirations For Your Next Trip</h2>
                  <p className="inspiration-subtitle">Read About Wonderful Adventure We Love Most</p>
                </div>
              </div>
              <div className="inspiration-bottom">
                <div className="inspiration-right">
                  <h3 className="inspiration-title">Difficult Roads Lead To</h3>
                  <p className="inspiration-title">Beautiful Destination</p>
                  <h1 className='read-more'>Read more</h1>
                </div>
              </div>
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

export default HomePage;