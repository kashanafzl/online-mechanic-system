import React from 'react';
import './Footer.css';

// import logo from '../../../Asserts/Img/law.svg';
import location from '../../../Asserts/Img/location.svg';

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="bgfooterdiv">
        <div className="overlay" />

        {/* <img src={logo} alt="Company Logo" className="footer-logo" /> */}

        <div className="mainfooterdiv">
          <div className="footer-location">
            <img src={location} alt="Location Icon" className="location-icon" />
            <h3>Kohat </h3>
          </div>

          <div className="footer-contact">
            <h4>Find Mechanic</h4>
            <p>+92-333-123213123</p>
          </div>

          <button className="footer-button">Get Directions</button>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Yawar khan. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
