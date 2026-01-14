import React, { useState } from 'react';
import './HotelDetails.css';
import { useNavigate } from 'react-router-dom';
import img_user1 from '../../images/img-user1.jpg'
import img_user2 from '../../images/img-user2.jpg'
import img_user3 from '../../images/img-user3.jpg'
import img_user4 from '../../images/img-user4.jpg'
import img_user5 from '../../images/img-user5.jpg'

import appstore from '../../images/appstore.gif';
import googleplay from '../../images/googleplay.gif';
import appstore2 from '../../images/appstore2.png';
import googleplay2 from '../../images/googleplay2.png';

const HotelDetails = () => {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('place-details');

  const sections = [
    { id: 'place-details', label: 'Place Details' },
    { id: 'info-prices', label: 'Info & Prices' },
    { id: 'rooms-beds', label: 'Rooms & Beds' },
    { id: 'place-rules', label: 'Place Rules' }
  ];

  const questions = [
    'How and when do I pay?',
    'Is there Anti-Allergic Meal?',
    'Does the hotel have a pool?',
    'Any Identification Documents Is Necessary',
    'What are the check-in and check-out times?',
    'Why was I charged?',
    'Is there a spa?'
  ];

  const reviews = [
    {
      name: 'Sofia',
      text: '"Our time at this hotel was marked by contemporary elegance and thoughtful amenities."',
      photo: img_user1,
      flag: 'src/icons/de.png'
    },
    {
      name: 'Sebastian',
      text: '"The rooms were great, and the services were awesome. Everything made our stay super enjoyable."',
      photo: img_user2,
      flag: 'src/icons/se.png'
    },
    {
      name: 'Maria',
      text: '"The hotel exceeded expectations with comfortable rooms, excellent services, making our stay truly enjoyable."',
      photo: img_user3,
      flag: 'src/icons/ca.png'
    },
    {
      name: 'Lena',
      text: '"The hotel was really nice, especially because of the fancy pool and tasty breakfast. It made our stay feel special."',
      photo: img_user4,
      flag: 'src/icons/us.png'
    },
    {
      name: 'Martin',
      text: '"For those seeking a blend of luxury and technology, this hotel is a dream come true."',
      photo: img_user5,
      flag: 'src/icons/nl.png'
    }
  ];

  const ratings = [
    { category: 'Staff Politeness', score: 8.6 },
    { category: 'VIP Options', score: 8.0 },
    { category: 'Free Wi-Fi Speed', score: 7.8 },
    { category: 'Cleanliness', score: 6.0 },
    { category: 'Access to City Center', score: 9.0 }
  ];

  return (
    <div className="hd-container">
      <section className="hd-photos-section">
        <div className="hd-photos-container">
          <div className="hd-main-photo">
            <img 
              src="src/images/hoteld1.jpg" 
              alt="Main hotel view"
              className="hd-main-photo-img"
            />
          </div>
          <div className="hd-side-photos">
            <div className="hd-small-photo">
              <img src="src/images/hoteld2.jpg" alt="Room 1" />
            </div>
            <div className="hd-small-photo">
              <img src="src/images/hoteld3.jpg" alt="Room 2" />
            </div>
            <div className="hd-small-photo">
              <img src="src/images/hoteld4.jpg" alt="Pool" />
            </div>
            <div className="hd-small-photo">
              <img src="src/images/hoteld5.jpg" alt="Restaurant" />
            </div>
          </div>
        </div>
      </section>

      <section className="hd-sections">
        <div className="hd-sections-container">
          <div className="hd-sections-nav">
            {sections.map((section) => (
              <button
                key={section.id}
                className={`hd-section-btn ${activeSection === section.id ? 'hd-active' : ''}`}
                onClick={() => setActiveSection(section.id)}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="hd-content-section">
        <div className="hd-content-container">
          <div className="hd-main-content">
            {activeSection === 'place-details' && (
              <div className="hd-section-content">
                <div className="hd-description-text">
                  <p>This stylish and roomy family home is nestled in Stockholm's Kista district, just 14 km away from the Royal Swedish Opera, Museum of Medieval Stockholm, and Stureplan. Offering the convenience of free private parking, it's also a short 9 km drive from Friends Arena and 14 km from Sergels Torg Square.</p>
                  <p>Explore nearby attractions like the Army Museum, just 15 km away, and The Royal Palace, situated 15 km from this charming home. For convenience, Bromma Stockholm Airport is the closest airport, located just 8 km away from this stylish and spacious family retreat.</p>
                  <p>Your stay at our hotel includes a complimentary breakfast to kickstart your day, and our rooms offer a cosy and comfortable retreat. Select rooms feature a relaxing bath tub for added luxury.</p>
                  <p>Our dedicated staff is at your service, ensuring a seamless and enjoyable experience throughout your stay. In addition to the inviting accommodations, indulge in extra leisure activities such as our fitness centre or pool. We've thoughtfully curated every aspect to make your stay special, promising a combination of comfort, convenience, and delightful extras.</p>
                </div>
              </div>
            )}

            <div className="hd-amenities-section">
              <div className="hd-amenities-content">
                <div className="hd-amenities-left">
                  <h3>Amenities</h3>
                  <div className="hd-amenities-columns">
                    <div className="hd-amenities-column">
                      <div className="hd-amenity-item">
                        <img src="src/icons/wifi.png" alt="wifi" className="hd-amenity-icon" />
                        Free wifi
                      </div>
                      <div className="hd-amenity-item">
                        <img src="src/icons/chopsticks-fork.png" alt="restaurant" className="hd-amenity-icon" />
                        Restaurant
                      </div>
                      <div className="hd-amenity-item">
                        <img src="src/icons/tub.png" alt="bathroom" className="hd-amenity-icon" />
                        Bathroom
                      </div>
                      <div className="hd-amenity-item">
                        <img src="src/icons/heavy-wind.png" alt="air conditioning" className="hd-amenity-icon" />
                        Air Conditioning
                      </div>
                    </div>
                    <div className="hd-amenities-column">
                      <div className="hd-amenity-item">
                        <img src="src/icons/car.png" alt="parking" className="hd-amenity-icon" />
                        Parking available
                      </div>
                      <div className="hd-amenity-item">
                        <img src="src/icons/dumbbell.png" alt="fitness" className="hd-amenity-icon" />
                        Fitness center
                      </div>
                      <div className="hd-amenity-item">
                        <img src="src/icons/single-bed.png" alt="room service" className="hd-amenity-icon" />
                        Room service
                      </div>
                      <div className="hd-amenity-item">
                        <img src="src/icons/tea-drink.png" alt="coffee" className="hd-amenity-icon" />
                        Tea/coffee machine
                      </div>
                    </div>
                  </div>
                </div>
                <div className="hd-amenities-right">
                  <div className="hd-booking-info">
                    <p className="hd-guests-info">
                      <strong>2 Adults, 3 Children, 4 Nights |</strong> Two Rooms ,Double Bed
                    </p>
                    <p className="hd-location">
                      <img src="src/icons/location_on.png" alt="location" className="hd-location-icon" />
                      Lärkvägen 22, Stockholm, Sweden
                    </p>
                    <div className="hd-price-section">
                      <span className="hd-price">$240</span>
                      <span className="hd-price-period"> Per night</span>
                    </div>
                    <button className="hd-book-now-btn" onClick={() => navigate('/hotelinf')}>Book now</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="hd-faq-section">
              <h3>The Most Frequented Questions Asked by Travellers</h3>
              <div className="hd-questions-list">
                {questions.map((question, index) => (
                  <div key={index} className="hd-question-item">
                    {question}
                  </div>
                ))}
              </div>
            </div>

            <div className="hd-hotel-reviews-section">
              <h3>Guest Reviews</h3>
              <div className="hd-hotel-reviews-cards">
                {reviews.map((review, index) => (
                  <div key={index} className="hd-hotel-review-card">
                    <div className="hd-hotel-review-avatar">
                      <img 
                        src={review.photo}
                        alt={review.name}
                        className="hd-hotel-avatar-img"
                      />
                    </div>
                    <div className="hd-hotel-reviewer-info">
                      <img 
                        src={review.flag} 
                        alt="flag" 
                        className="hd-hotel-reviewer-flag"
                      />
                      <h4 className="hd-hotel-reviewer-name">{review.name}</h4>
                    </div>
                    <p className="hd-hotel-review-text">{review.text}</p>
                    <span className="hd-hotel-read-more">Read more...</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hd-review-rates-section">
              <h3>Review Rates</h3>
              <div className="hd-ratings-horizontal-line">
                {ratings.map((rating, index) => (
                  <div key={index} className="hd-rating-item-inline">
                    <div className="hd-rating-info-inline">
                      <span className="hd-rating-category-inline">{rating.category}</span>
                      <span className="hd-rating-score-inline">{rating.score}</span>
                    </div>
                    <div className="hd-rating-bar-container-inline">
                      <div 
                        className="hd-rating-bar-fill-inline"
                        style={{ width: `${rating.score * 10}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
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

export default HotelDetails;