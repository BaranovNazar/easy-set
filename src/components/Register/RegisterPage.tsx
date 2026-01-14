import React from 'react';
import '../AuthPages/AuthPages.css';
import registerImage from '../../images/login-ph.jpg';

import fb from '../../icons/fb.png'
import apple from '../../icons/apple.png'
import google from '../../icons/google.png' 

const RegisterPage = () => {
  return (
    <div className="auth-page register-page">
      <div className="auth-container">
        <div className="auth-image-side">
          <img src={registerImage} alt="Travel" className="auth-side-image" />
        </div>
        
        <div className="auth-form-side">
          <div className="auth-header">
            <h2>Register</h2>
          </div>
          
          <form className="auth-form">
            <div className="name-fields-row">
              <div className="form-group name-field">
                <label>First Name</label>
                <input 
                  type="text" 
                  placeholder="Enter your first name"
                  className="auth-input"
                />
              </div>
              
              <div className="form-group name-field">
                <label>Last Name</label>
                <input 
                  type="text" 
                  placeholder="Enter your last name"
                  className="auth-input"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label>Email</label>
              <input 
                type="email" 
                placeholder="Fosyset24@Gmail.Com"
                className="auth-input"
              />
            </div>
            
            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                placeholder="Create your password"
                className="auth-input"
              />
            </div>
            
            <div className="form-group">
              <label>Confirm Password</label>
              <input 
                type="password" 
                placeholder="Confirm your password"
                className="auth-input"
              />
            </div>
            
            <div className="form-options">
              <label className="checkbox-label">
                <input type="checkbox" />
                <span>I agree to the Terms and Conditions</span>
              </label>
            </div>
            
            <button type="submit" className="auth-button register-button">Register</button>
          </form>
          
          <div className="auth-footer">
            <p>Already have an account? <a href="/login">Login !</a></p>
          </div>
          <div className='auth-footer2'>
            <p>Or</p>
          </div>
          <div className='footer-apps'>
            <img src={fb} alt="fb"></img>
            <img src={apple} alt="apple"></img>
            <img src={google} alt="google"></img>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;