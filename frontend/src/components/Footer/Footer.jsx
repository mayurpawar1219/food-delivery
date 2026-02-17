import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">

        <div className="footer-left">
          <img src={assets.logo} alt="Tomato Logo" className="footer-logo" />

          <p className="footer-description">
            Zomato is your trusted food delivery partner bringing delicious meals 
            from your favorite restaurants directly to your doorstep. Fast, fresh, 
            and reliable service every time.
          </p>

          <div className="footer-social">
            <a href="#" aria-label="Facebook">
              <img src={assets.facebook_icon} alt="Facebook" />
            </a>
            <a href="#" aria-label="Twitter">
              <img src={assets.twitter_icon} alt="Twitter" />
            </a>
            <a href="#" aria-label="LinkedIn">
              <img src={assets.linkedin_icon} alt="LinkedIn" />
            </a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Company</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="#explore-menu">Menu</a></li>
            <li><a href="#app-download">Download App</a></li>
            <li><a href="#footer">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <ul>
            <li>
              <a href="tel:+9102533554643">+91 0253 3554 643</a>
            </li>
            <li>
              <a href="mailto:support@tomato.com">
                support@zomato.com
              </a>
            </li>
            <li>Nashik, Maharashtra, India</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Zomato. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
