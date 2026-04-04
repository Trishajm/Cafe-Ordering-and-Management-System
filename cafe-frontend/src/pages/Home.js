import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  FaClipboardList,
  FaUsers,
  FaShieldAlt,
  FaUserPlus,
  FaSearch,
  FaShoppingCart,
  FaTasks,
  FaUserTie,
  FaUser,
  FaUserCog,
} from "react-icons/fa";

import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div className="home">
        {/* HERO SECTION */}
        <section className="hero">
          <h1>Cafe Management System</h1>
          <p>
            Manage orders, users, and cafe operations efficiently from one
            platform.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Get Started</button>
            <button className="secondary-btn">Browse Cafes</button>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="features">
          <h2 className="section-title">Why Choose Our System?</h2>

          <div className="feature-grid">
            <div className="feature-card">
              <FaClipboardList size={40} color="#ff8c00" />
              <h3>Easy Order Management</h3>
              <p>Track and manage customer orders in real time.</p>
            </div>

            <div className="feature-card">
              <FaUsers size={40} color="#ff8c00" />
              <h3>User Friendly</h3>
              <p>Simple and intuitive interface for staff and customers.</p>
            </div>

            <div className="feature-card">
              <FaShieldAlt size={40} color="#ff8c00" />
              <h3>Secure System</h3>
              <p>Secure login and data handling using modern standards.</p>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="how-it-works">
          <h2 className="section-title">How It Works</h2>

          <div className="steps-container">
            <div className="step-card">
              <FaUserPlus size={36} color="#ff8c00" />
              <h3>Sign Up</h3>
              <p>Create an account to access cafe services.</p>
            </div>

            <div className="step-card">
              <FaSearch size={36} color="#ff8c00" />
              <h3>Browse Cafes</h3>
              <p>Explore nearby cafes and menus easily.</p>
            </div>

            <div className="step-card">
              <FaShoppingCart size={36} color="#ff8c00" />
              <h3>Place Order</h3>
              <p>Order food online with just a few clicks.</p>
            </div>

            <div className="step-card">
              <FaTasks size={36} color="#ff8c00" />
              <h3>Manage Orders</h3>
              <p>Track and manage orders in real time.</p>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="testimonials">
          <h2>What Our Users Say</h2>

          <div className="testimonial-container">
            <div className="testimonial-card">
              <FaUserTie size={32} color="#ff8c00" />
              <p>
                “CafeEase made managing orders effortless. Our daily workflow is
                now smooth and fast.”
              </p>
              <h4>— Cafe Owner</h4>
            </div>

            <div className="testimonial-card">
              <FaUser size={32} color="#ff8c00" />
              <p>
                “The interface is very user-friendly. I can place orders and
                track them easily.”
              </p>
              <h4>— Customer</h4>
            </div>

            <div className="testimonial-card">
              <FaUserCog size={32} color="#ff8c00" />
              <p>
                “A modern solution for cafes. Secure, fast, and reliable.”
              </p>
              <h4>— Manager</h4>
            </div>
          </div>
        </section>
      </div>

      

      <Footer />
    </>
  );
}

export default Home;
