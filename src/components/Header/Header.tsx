import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';
import logo from '../../images/Logo.png';
import help from '../../icons/Help.png';
import lang from '../../icons/lang.png';
import search from '../../icons/search-normal.png';

const Header = () => {
  const navigate = useNavigate();
  return (
    <>
      <header className="header">
        <div className="container">
          <div className="logo-section">
            <img src={logo} alt="EasySet24 Logo" className="logo-image" />
            <div className="icons-container">
              <img src={help} alt="help" className='help-icon' />
              <img src={lang} alt='lang' className='lang-icon' />
              <div className="search-container">
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="search-input"
                />
                <img src={search} alt="search" className="search-icon" />
              </div>
            </div>
          </div>
          <nav className="header-buttons">
            <button 
              className="sign-in-btn"
              onClick={() => navigate('/login')}
            >
              Sign In
            </button>
            
            <button 
              className="register-btn"
              onClick={() => navigate('/register')}
            >
              Register
            </button>
          </nav>
        </div>
      </header>
      
      <div className="bottom-nav">
        <div className="container">
          <nav className="bottom-nav-buttons">
            <a className="nav-button">Trip</a>
            <a className="nav-button">%Deals</a>
            <a className="nav-button1" onClick={() => navigate('/why-choose-us')}>Hotel</a>
            <a className="nav-button">Flight</a>
            <a className="nav-button">Apartment</a>
            <a className="nav-button">Camper</a>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;