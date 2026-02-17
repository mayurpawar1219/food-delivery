import React from "react";
import "./AppDownload.css";
import { assets } from "../../assets/assets";

const AppDownload = () => {
  return (
    <div className="app-download" id="app-download">
      <p className="app-download-title">
        For Better Experience Download <br /> Zomato App
      </p>

      <div className="app-download-platforms">
        <a href="#" className="store-btn">
          <img src={assets.app_store} alt="Download on App Store" />
        </a>

        <a href="#" className="store-btn">
          <img src={assets.play_store} alt="Get it on Google Play" />
        </a>
      </div>
    </div>
  );
};

export default AppDownload;
