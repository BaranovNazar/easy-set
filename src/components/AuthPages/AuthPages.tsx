import React from 'react';
import './AuthPages.css';
import loginImage from '../../images/login-ph.jpg';

import fb from '../../icons/fb.png'
import apple from '../../icons/apple.png'
import google from '../../icons/google.png' 

const LoginPage = () => {
  return (
    <div className="auth-page login-page">
      <div className="auth-container">
        <div className="auth-image-side">
          <img src={loginImage} alt="Travel" className="auth-side-image" />
        </div>
        
        <div className="auth-form-side">
          <div className="auth-header">
            <h2>Login</h2>
            <p>Login to access your fosyset24 account</p>
          </div>
          
          <form className="auth-form">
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
                placeholder="Enter your password"
                className="auth-input"
              />
            </div>
            
            <div className="form-options">
              <label className="checkbox-label">
                <input type="checkbox" />
                <span>Remember Me</span>
              </label>
            </div>
            
            <button type="submit" className="auth-button login-button">Login</button>
          </form>
          
          <div className="auth-footer">
            <p>Don't have an account in fosyset24 yet? <a href="/register">Register !</a></p>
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

export default LoginPage;