import React from 'react'
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa";
import logo from "../assets/logo-colored.png";
import appstore from "../assets/AppStore.png";
import playstore from "../assets/PlayStore.png";
import US from "../assets/US@2x.png";
import uparrow from "../assets/Vector.png";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      {/* TOP */}   
      <div className="footer-top">

        {/* BRAND */}
        <div className="footer-brand">
          <div className="brand-logo">
            <img src={logo} alt="" />
          </div>

          <p>
            Best information about the company
            <br />
            gies here but now lorem ipsum is
          </p>

          <div className="socials">
            <FaFacebookF />
            <FaTwitter />
            <FaLinkedinIn />
            <FaInstagram />
            <FaYoutube />
          </div>
        </div>

        {/* COLUMNS */}
        <div className="footer-columns">

          <div>
            <h4>About</h4>
            <a href="#">About Us</a>
            <a href="#">Find store</a>
            <a href="#">Categories</a>
            <a href="#">Blogs</a>
          </div>

          <div>
            <h4>Partnership</h4>
            <a href="#">About Us</a>
            <a href="#">Find store</a>
            <a href="#">Categories</a>
            <a href="#">Blogs</a>
          </div>

          <div>
            <h4>Information</h4>
            <a href="#">Help Center</a>
            <a href="#">Money Refund</a>
            <a href="#">Shipping</a>
            <a href="#">Contact us</a>
          </div>

          <div>
            <h4>For users</h4>
            <a href="#">Login</a>
            <a href="#">Register</a>
            <a href="#">Settings</a>
            <a href="#">My Orders</a>
          </div>

          <div className="apps">
            <h4>Get app</h4>
            <img src={appstore} alt="" />
            <img src={playstore} alt="" />
          </div>

        </div>
      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <span>© 2023 Ecommerce.</span>

        <div className="language">
          <img src={US} alt="" />
          <span>English</span>
          <span><img src={uparrow} alt="" /></span>
        </div>
      </div>

    </footer>
  );
}

export default Footer
