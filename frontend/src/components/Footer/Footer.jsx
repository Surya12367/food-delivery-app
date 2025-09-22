import React from "react";
import "./Footer.css";
import assets from "../../assets/assets";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt="" />
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fugit
            earum voluptatem doloribus facilis et, odio, reiciendis magnam
            ratione doloremque similique corporis! Autem, accusantium! Minima
            aliquam ad magni dicta, sequi optio?
          </p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
          </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+91 1234567892</li>
            <li>conatct@tomato.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p>© 2025 Tomato. Fresh Taste, Better Life.</p>
    </div>
  );
};

export default Footer;
