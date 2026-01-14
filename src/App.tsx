import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import HomePage from './components/HomePage/HomePage';
import SecondPage from './components/SecondPage/SecondPage';
import LoginPage from './components/AuthPages/AuthPages';
import RegisterPage from './components/Register/RegisterPage';
import HotelPage from './components/HotelPage/HotelPage';
import HotelFavorites from './components/HotelFavorites/HotelFavorites';
import HotelDetails from './components/HotelDetails/HotelDetails';
import HotelInformation from './components/HotelInformation/HotelInformation';
import HotelReservation from './components/HotelReservation/HotelReservation';
import Accounts from './components/Accounts/Accounts';
import Error from './components/Error/Error404';
import AboutUs from './components/Contact/AboutUs';
import CustomerService from './components/Contact/CustomerService';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/why-choose-us" element={<SecondPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/hotel" element={<HotelPage />} />
            <Route path="/hotelfavorites" element={<HotelFavorites />} />
            <Route path="/hoteldetails" element={<HotelDetails />} />
            <Route path="/hotelinf" element={<HotelInformation />} />
            <Route path="/hotelres" element={<HotelReservation />} />
            <Route path="/accounts" element={<Accounts />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/customer-service" element={<CustomerService />} />
            <Route path="*" element={<Error />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;