import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SecondPage.css';
import whyChooseUsBg from '../../images/bg-hr.jpg';
import hotel1 from '../../images/image 1.png';
import hotel2 from '../../images/image 1-1.png';
import hotel3 from '../../images/image 1-2.png';
import hotel4 from '../../images/Image 1-3.jpg';
import hotel5 from '../../images/Image 1-4.jpg';
import specialOffersBg from '../../images/specialOffersBg.jpg';
import offer1 from '../../images/offer1.jpg';
import offer2 from '../../images/offer2.jpg';
import offer3 from '../../images/offer3.jpg';
import offer4 from '../../images/offer4.jpg';
import offer5 from '../../images/offer5.jpg';
import offer6 from '../../images/offer6.jpg';
import comparison1 from '../../images/comparison1.jpg';
import comparison2 from '../../images/comparison2.jpg';
import user1 from '../../images/user1.png';
import user2 from '../../images/user2.png';
import user3 from '../../images/user3.png';
import reviewsbg from '../../images/bg-reviews.jpg';
import final1 from '../../images/final1.jpg';
import final2 from '../../images/final2.jpg';
import final3 from '../../images/final3.jpg';
import final4 from '../../images/final4.jpg';
import appstore from '../../images/appstore.gif';
import googleplay from '../../images/googleplay.gif';
import appstore2 from '../../images/appstore2.png';
import googleplay2 from '../../images/googleplay2.png';
import france from '../../images/france.png';
import norway from '../../images/norway.png';
import canada from '../../images/canada.png';

const SecondPage = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('Special Offers');
  const sections = ['Special Offers', 'Last Search', 'Trending Destinations', 'Highest Reviewed'];

  const specialOffers = [
    { id: 1, image: offer1 }, { id: 2, image: offer2 }, { id: 3, image: offer3 },
    { id: 4, image: offer4 }, { id: 5, image: offer5 }, { id: 6, image: offer6 }
  ];

  const hotels = [
    { id: 1, image: hotel1, name: 'Special Offers', description: 'Exclusive deals and discounts', x: '15%', y: '20%' },
    { id: 2, image: hotel2, name: 'Last Search', description: 'Your recently viewed hotels', x: '70%', y: '15%' },
    { id: 3, image: hotel3, name: 'Trending Destinations', description: 'Most popular places to visit', x: '45%', y: '50%' },
    { id: 4, image: hotel4, name: 'Highest Reviewed', description: 'Top rated hotels with excellent feedback', x: '75%', y: '60%' },
    { id: 5, image: hotel5, name: 'Highest Reviewed', description: 'Premium accommodations with service', x: '20%', y: '75%' }
  ];

  const flags = [france, norway, canada];
  const users = [user1, user2, user3];
  const finalImages = [final1, final2, final3, final4];

  return (
    <div className="second-page">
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
              <button className="search-btn" onClick={() => navigate('/hotelfavorites')}>Search</button>
            </div>
          </div>
        </div>
      </section>

      <section className="why-choose-us-banner">
        <div className="why-choose-us-image" style={{ backgroundImage: `url(${whyChooseUsBg})` }}>
          <div className="why-choose-us-overlay">
            <h2 className="why-choose-us-title">Why Choose Us?</h2>
            <button className="explore-more-btn" onClick={() => navigate('/hotel')}>Explore More</button>
            <div className="exclusive-hotel-text">Exclusive Hotel Search!</div>
          </div>
        </div>
      </section>

      <div className="sections-tabs-container">
        <div className="sections-tabs">
          {sections.map((section) => (
            <button
              key={section}
              className={`section-tab ${activeSection === section ? 'active' : ''}`}
              onClick={() => setActiveSection(section)}
            >
              {section}
            </button>
          ))}
        </div>
      </div>

      <section className="special-offers-section2">
        <div className="special-offers-container">
          <div className="special-offers-background" style={{ backgroundImage: `url(${specialOffersBg})` }}>
            <div className="special-offers-overlay">
              <div className="hotels-container">
                {hotels.map((hotel) => (
                  <div key={hotel.id} className="hotel-card" style={{ left: hotel.x, top: hotel.y }}>
                    <div className="hotel-image"><img src={hotel.image} alt={hotel.name} /></div>
                    <div className="hotel-info">
                      <h3 className="hotel-name">{hotel.name}</h3>
                      <p className="hotel-description">{hotel.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="special-offers-cards-section">
        <div className="container">
          <h2 className="section-title">Special Offers</h2>
          <div className="offers-row">
            <div className="offer-card-small"><img src={specialOffers[0].image} alt="Special Offer" /><div className="offer-content"><button className="offer-btn">View Offer</button></div></div>
            <div className="offer-card-large"><img src={specialOffers[1].image} alt="Special Offer" /><div className="offer-content"><button className="offer-btn">View Offer</button></div></div>
            <div className="offer-card-small"><img src={specialOffers[2].image} alt="Special Offer" /><div className="offer-content"><button className="offer-btn">View Offer</button></div></div>
          </div>
          <div className="offers-row">
            <div className="offer-card-small"><img src={specialOffers[3].image} alt="Special Offer" /><div className="offer-content"><button className="offer-btn">View Offer</button></div></div>
            <div className="offer-card-large"><img src={specialOffers[4].image} alt="Special Offer" /><div className="offer-content"><button className="offer-btn">View Offer</button></div></div>
            <div className="offer-card-small"><img src={specialOffers[5].image} alt="Special Offer" /><div className="offer-content"><button className="offer-btn">View Offer</button></div></div>
          </div>
        </div>
      </section>

      <section className="comparison-section">
        <div className="container">
          <h2 className="comparison-title">Make a Comparison</h2>
          <div className="comparison-cards">
            <div className="comparison-card"><img src={comparison1} alt="Past Offers" /><div className="comparison-content"><p>The past offers with the highest reviews outshine others, standing as a testament to their exceptional quality.</p></div></div>
            <div className="comparison-card"><img src={comparison2} alt="New Year in NYC" /><div className="comparison-content"><p>Ring in the new year with iconic moments and unforgettable memories in New York City</p></div></div>
          </div>
        </div>
      </section>

      <section className="reviews-section">
        <div className="reviews-background" style={{ backgroundImage: `url(${reviewsbg})` }}>
          <div className="reviews-overlay">
            <div className="reviews-container">
              <div className="reviews-cards">
                {[0, 1, 2].map((index) => (
                  <div key={index} className="review-card">
                    <div className="user-avatar"><img src={users[index]} alt="User" /></div>
                    <div className="user-info">
                      <div className="user-name-with-flag">
                        <img src={flags[index]} alt="Flag" className="user-flag" />
                        <h3 className="user-name">John Smith</h3>
                      </div>
                    </div>
                    <p className="review-text">"Excellent service! The hotels were amazing and the booking process was very smooth. Will definitely use this platform again for my future travels."</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="reserve-hotel-section">
        <div className="container">
          <div className="reserve-cards">
            <div className="reserve-row">
              <div className="reserve-card"><img src={finalImages[0]} alt="Hotel" /><div className="reserve-overlay"><div className="reserve-text">Reserve Your hotel, Pursue Your Team</div></div></div>
              <div className="reserve-card"><img src={finalImages[1]} alt="Hotel" /><div className="reserve-overlay"><div className="reserve-text">Reserve Your hotel, Pursue Your Team</div></div></div>
            </div>
            <div className="reserve-row">
              <div className="reserve-card"><img src={finalImages[2]} alt="Hotel" /><div className="reserve-overlay"><div className="reserve-text">Reserve Your hotel, Pursue Your Team</div></div></div>
              <div className="reserve-card"><img src={finalImages[3]} alt="Hotel" /><div className="reserve-overlay"><div className="reserve-text">Reserve Your hotel, Pursue Your Team</div></div></div>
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

export default SecondPage;