import React from 'react';
import './Footer.css';
import visa from '../../images/Visa Card.png';
import amex from '../../images/Amex.png';
import mc from '../../images/Master Card.png';
import pp from '../../images/Paypal.png';
import linked from '../../images/_Linkedin.png';
import tg from '../../images/_Telegram.png';
import tw from '../../images/_Twitter.png';
import fb from '../../images/Facebook.png';
import insta from '../../images/_Instagram.png';

const Footer = () => {
  const footerData = {
    about: [
      { text: 'Our Story', href: '/our-story' },
      { text: 'Work With Us', href: '/work-with-us' },
      { text: 'Press & Media', href: '/press' },
      { text: 'Privacy & Security', href: '/privacy' }
    ],
    weOffer: [
      { text: 'Trip Sponsorship', href: '/sponsorship' },
      { text: 'Last Minutes Flights', href: '/last-minute' },
      { text: 'Best Deals', href: '/best-deals' },
      { text: 'AI-Driven Search', href: '/ai-search' }
    ],
    headquarters: [
      { text: 'England', href: '/england' },
      { text: 'France', href: '/france' },
      { text: 'Canada', href: '/canada' },
      { text: 'Iceland', href: '/iceland' }
    ],
    travelBlogs: [
      { text: 'Boll Travel Guide', href: '/boll-guide' },
      { text: '8st Travel Guide', href: '/8st-guide' },
      { text: 'Peru Travel Guide', href: '/peru-guide' },
      { text: 'Swiss Travel Guide', href: '/swiss-guide' }
    ],
    activities: [
      { text: 'Tour Loading', href: '/tours' },
      { text: 'Cruising & Sailing', href: '/cruising' },
      { text: 'Camping', href: '/camping' },
      { text: 'Kayaking', href: '/kayaking' }
    ],
    service: [
      { text: 'Report Error', href: '/report' },
      { text: 'Ask Online', href: '/ask' },
      { text: 'Travel Insurance', href: '/insurance' }
    ]
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About Us</h4>
            {footerData.about.map((item, index) => (
              <a key={index} href={item.href}>{item.text}</a>
            ))}
          </div>

          <div className="footer-section">
            <h4>We Offer</h4>
            {footerData.weOffer.map((item, index) => (
              <a key={index} href={item.href}>{item.text}</a>
            ))}
          </div>

          <div className="footer-section">
            <h4>Headquarters</h4>
            {footerData.headquarters.map((item, index) => (
              <a key={index} href={item.href}>{item.text}</a>
            ))}
          </div>

          <div className="footer-section">
            <h4>Travel Blogs</h4>
            {footerData.travelBlogs.map((item, index) => (
              <a key={index} href={item.href}>{item.text}</a>
            ))}
          </div>

          <div className="footer-section">
            <h4>Activities</h4>
            {footerData.activities.map((item, index) => (
              <a key={index} href={item.href}>{item.text}</a>
            ))}
          </div>

          <div className="footer-section">
            <h4>Service</h4>
            {footerData.service.map((item, index) => (
              <a key={index} href={item.href}>{item.text}</a>
            ))}
          </div>
        </div>

        <div className="payment-social-form-container">
          <div className="payment-methods">
            <img src={visa} alt="Visa" className="payment-icon" />
            <img src={amex} alt="American Express" className="payment-icon" />
            <img src={mc} alt="MasterCard" className="payment-icon" />
            <img src={pp} alt="PayPal" className="payment-icon" />
          </div>
          
          <div className="social-media">
            <a href="#" className="social-link">
              <img src={linked} alt="LinkedIn" className="social-icon" />
            </a>
            <a href="#" className="social-link">
              <img src={tg} alt="Telegram" className="social-icon" />
            </a>
            <a href="#" className="social-link">
              <img src={tw} alt="Twitter" className="social-icon" />
            </a>
            <a href="#" className="social-link">
              <img src={fb} alt="Facebook" className="social-icon" />
            </a>
            <a href="#" className="social-link">
              <img src={insta} alt="Instagram" className="social-icon" />
            </a>
          </div>

          <div className="email-subscription">
            <h4>Email</h4>
            <form className="subscription-form">
              <input
                type="email"
                placeholder="Your email address"
                className="email-input"
              />
              <button type="submit" className="subscribe-btn">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="copyright">
          <p>Copyright © 2024 назикбар и донсков яков</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;