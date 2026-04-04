import React from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* LEFT: BRAND */}
        <div className="footer-section">
          <h3>Cafe Management System</h3>
          <p>
            A modern platform to manage cafe operations, orders, and users
            efficiently.
          </p>
        </div>

        {/* CENTER: LINKS */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
          </ul>
        </div>

        {/* RIGHT: CONTACT */}
        <div className="footer-section">
          <h4>Contact Us</h4>
          <p><FaEnvelope /> support@cafemanagement.com</p>
          <p><FaPhoneAlt /> +91 98765 43210</p>
          <p><FaMapMarkerAlt /> Bangalore, India</p>
        </div>
      </div>

      {/* BOTTOM COPYRIGHT */}
      <div className="footer-bottom">
        © 2026 Cafe Management System. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
